const cheerio    = require('cheerio');
const puppeteer  = require('puppeteer');

const BASE_URL  = 'https://lhr.nu.edu.pk';
const PAGE_TTL  = 6 * 60 * 60 * 1000; // 6 hours per page

// Pages that need a real browser (JS-rendered)
const JS_RENDERED_URLS = new Set([
  'http://www.nu.edu.pk/Admissions/FeeStructure',
]);

// Per-page cache: url/path -> { text, time }
const pageCache = new Map();

const PAGE_ROUTES = [
  {
    path: '/faculty/',
    keywords: ['teacher', 'faculty', 'professor', 'sir', 'mam', "ma'am", 'lecturer',
               'instructor', 'who teaches', 'contact', 'email', 'office'],
  },
  {
    path: '/societies/',
    keywords: ['societ', 'club', 'softec', 'acm', 'gdsc', 'speed', 'iqra',
               'dramatic', 'extracurricular', 'event', 'competition'],
  },
  {
    path: '/admissions/',
    keywords: ['admission', 'apply', 'entry test', 'merit', 'enroll',
               'requirement', 'undergraduate', 'criteria', 'deadline'],
  },
  {
    // Fee structure is JS-rendered — use full URL
    url: 'http://www.nu.edu.pk/Admissions/FeeStructure',
    keywords: ['fee', 'credit hour', 'tuition', 'per hour', 'charges', 'cost',
               'how much', 'price', 'payment'],
  },
  {
    path: '/campusLife/',
    keywords: ['campus', 'hostel', 'cafeteria', 'sport', 'facilit', 'transport',
               'gym', 'library', 'lab', 'canteen'],
  },
  {
    path: '/research/',
    keywords: ['research', 'thesis', 'publication', 'phd', 'ms ', 'graduate',
               'supervisor', 'project'],
  },
  {
    path: '/news/',
    keywords: ['news', 'announcement', 'upcoming', 'latest', 'recent', 'schedule',
               'holiday', 'semester start', 'exam'],
  },
  {
    path: '/about/',
    keywords: ['about', 'history', 'mission', 'vision', 'fast', 'nuces',
               'university', 'chancellor', 'rector'],
  },
  {
    path: '/acce/',
    keywords: ['computer science', 'software engineering', 'data science',
               'cs ', 'bscs', 'bsse', 'bsds', 'ai', 'artificial intelligence'],
  },
  {
    path: '/ee/',
    keywords: ['electrical', 'bsee', 'electronics', 'ee '],
  },
  {
    path: '/support/',
    keywords: ['support', 'help desk', 'it support', 'erp', 'portal'],
  },
];

const BASELINE_PATHS = ['/about/'];

function matchUrls(query) {
  const q = query.toLowerCase();
  const matched = new Set(BASELINE_PATHS.map((p) => `${BASE_URL}${p}`));

  for (const route of PAGE_ROUTES) {
    if (route.keywords.some((kw) => q.includes(kw))) {
      matched.add(route.url ?? `${BASE_URL}${route.path}`);
    }
  }

  return Array.from(matched);
}

// Plain fetch for static HTML pages
async function fetchStatic(url) {
  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(8000),
      headers: { 'User-Agent': 'UniPal-Bot/1.0' },
    });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  }
}

// Puppeteer for JS-rendered pages — returns plain text directly, skips cheerio
async function fetchWithBrowser(url) {
  let browser;
  try {
    browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 20000 });
    const text = await page.evaluate(() => document.body.innerText);
    return { type: 'text', content: text };
  } catch {
    return null;
  } finally {
    if (browser) await browser.close();
  }
}

function extractText(html, url) {
  const $ = cheerio.load(html);
  $('nav, footer, script, style, header, .navbar, .footer').remove();

  const title = $('title').text().replace(/\s+/g, ' ').trim();
  const lines = [];

  $('h1, h2, h3, h4, h5, p, li, td, th').each((_, el) => {
    const text = $(el).text().replace(/\s+/g, ' ').trim();
    if (text.includes('@') || text.length > 20) lines.push(text);
  });

  return `## ${title || url}\n${lines.slice(0, 150).join('\n')}`;
}

async function getPageText(url) {
  const cached = pageCache.get(url);
  if (cached && Date.now() - cached.time < PAGE_TTL) return cached.text;

  const needsBrowser = JS_RENDERED_URLS.has(url);
  console.log(`[scraper] Fetching ${url} via ${needsBrowser ? 'Puppeteer' : 'fetch'}…`);

  let text;
  if (needsBrowser) {
    const result = await fetchWithBrowser(url);
    text = result ? `## ${url}\n${result.content.slice(0, 6000)}` : `## ${url}\n[unavailable]`;
  } else {
    const html = await fetchStatic(url);
    text = html ? extractText(html, url) : `## ${url}\n[unavailable]`;
  }

  pageCache.set(url, { text, time: Date.now() });
  return text;
}

async function getScrapedContext(query) {
  const urls = matchUrls(query);
  console.log(`[scraper] Query matched: ${urls.join(', ')}`);

  const results = await Promise.all(urls.map(getPageText));
  return results.join('\n\n---\n\n');
}

module.exports = { getScrapedContext };
