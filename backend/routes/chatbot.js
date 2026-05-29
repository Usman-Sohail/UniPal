const express            = require('express');
const prisma             = require('../lib/prisma');
const { getScrapedContext } = require('../lib/scraper');

const router = express.Router();

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL   = 'llama-3.3-70b-versatile';

// Build system prompt from live DB data + static FAST-NUCES facts
async function buildSystemPrompt(query) {
  const [teacherGroups, courseGroups, mentors, scrapedContext] = await Promise.all([
    prisma.teacherReview.groupBy({
      by: ['teacherName'],
      _count: { id: true },
      _avg: { overallRating: true },
    }),
    prisma.courseReview.groupBy({
      by: ['courseName', 'courseCategory'],
      _count: { id: true },
      _avg: { overallRating: true },
    }),
    prisma.mentor.findMany({
      where: { isActive: true },
      select: { name: true, position: true, company: true, skills: true, availableSpots: true },
    }),
    getScrapedContext(query),
  ]);

  const teacherLines = teacherGroups
    .map(t => `- ${t.teacherName}: avg rating ${t._avg.overallRating?.toFixed(2) ?? 'N/A'} (${t._count.id} review${t._count.id !== 1 ? 's' : ''})`)
    .join('\n');

  const courseLines = courseGroups
    .map(c => `- ${c.courseName} (${c.courseCategory}): avg rating ${c._avg.overallRating?.toFixed(2) ?? 'N/A'} (${c._count.id} review${c._count.id !== 1 ? 's' : ''})`)
    .join('\n');

  const mentorLines = mentors
    .map(m => `- ${m.name}${m.position ? `, ${m.position}` : ''}${m.company ? ` at ${m.company}` : ''} | Skills: ${m.skills.join(', ')} | Spots: ${m.availableSpots}`)
    .join('\n');

  return `You are a helpful assistant for UniPal, a student platform built by students at FAST-NUCES Lahore.

You have been given real-time context pulled from the UniPal database and a curated FAST-NUCES knowledge base. This is NOT training data — it is live context injected at runtime for this conversation.

Your context includes:
1. Teacher ratings aggregated from student reviews in the UniPal database
2. Course ratings aggregated from student reviews in the UniPal database
3. Active mentors currently listed on UniPal
4. Curated facts about FAST-NUCES Lahore (programs, grading, societies, etc.)

Rules:
- Answer only from the context below. Do not make up ratings, names, or data.
- You have scraped content from the FAST-NUCES Lahore website included below. Use it to answer questions about societies, news, and university info.
- If someone asks for something not in your context (e.g. a teacher's email, phone number, office hours), say you don't have that and suggest they check the official FAST-NUCES website or ERP portal.
- Keep answers concise and practical.

---
FAST-NUCES LAHORE FACTS:
- Full name: FAST - National University of Computer and Emerging Sciences, Lahore campus
- Programs: BS Computer Science, BS Software Engineering, BS Data Science, BS Electrical Engineering, BS Accounting & Finance, MBA, MS/PhD programs
- Semester system: Fall (Sep-Jan) and Spring (Feb-Jun)
- Grading: CGPA out of 4.0. GPA below 2.0 results in academic probation.
- Course registration is done via the ERP portal
- Societies include: SOFTEC (tech competition), ACM, GDSC, SPEED (engineering), Iqra (social), Dramatics Club, and others
- SOFTEC is FAST's flagship software competition held annually

---
TEACHERS ON UNIPAL (with average ratings from student reviews):
${teacherLines || 'No teacher reviews yet.'}

---
COURSES ON UNIPAL (with average ratings from student reviews):
${courseLines || 'No course reviews yet.'}

---
ACTIVE MENTORS ON UNIPAL:
${mentorLines || 'No active mentors currently.'}

---
FAST-NUCES WEBSITE CONTENT (scraped live):
${scrapedContext}

---
UNIPAL FEATURES:
- Teacher reviews: rate professors on marking style, teaching methodology, clarity, engagement, and more
- Course reviews: rate courses on difficulty, workload, relevance, and provide pros/cons
- Mentorship: browse professionals, view profiles, send mentorship requests
- Book exchange: donate textbooks, browse what others are donating
- Discussions: post questions and share advice with other students
- FAQ: common questions about FAST-NUCES policies and procedures`;
}

// POST /api/chatbot
router.post('/', async (req, res) => {
  const { message, history = [] } = req.body;

  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    return res.status(400).json({ error: 'Message is required.' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'Chatbot is not configured yet.' });
  }

  try {
    const systemPrompt = await buildSystemPrompt(message);

    // history is an array of { role: 'user'|'assistant', content: string }
    const messages = [
      { role: 'system', content: systemPrompt },
      ...history.slice(-6), // keep last 3 exchanges for context, avoid token bloat
      { role: 'user', content: message.trim() },
    ];

    const groqRes = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ model: GROQ_MODEL, messages, max_tokens: 512, temperature: 0.5 }),
      signal: AbortSignal.timeout(15000),
    });

    if (!groqRes.ok) {
      if (groqRes.status === 401) return res.status(503).json({ error: 'Invalid Groq API key.' });
      if (groqRes.status === 429) return res.status(429).json({ error: 'Rate limit reached. Try again in a moment.' });
      throw new Error(`Groq returned ${groqRes.status}`);
    }

    const data  = await groqRes.json();
    const reply = data.choices[0]?.message?.content?.trim();
    if (!reply) throw new Error('Empty response from Groq');

    res.json({ reply });
  } catch (err) {
    console.error('Chatbot error:', err.message);
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

module.exports = router;
