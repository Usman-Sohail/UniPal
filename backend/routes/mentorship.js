const express = require('express');
const prisma = require('../lib/prisma');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// POST /api/mentorship/request/:mentorId , student sends a request
router.post('/request/:mentorId', authenticateToken, async (req, res) => {
  const studentId = req.user.id;
  const { mentorId } = req.params;
  const { message } = req.body;

  try {
    const mentor = await prisma.mentor.findUnique({ where: { id: mentorId } });
    if (!mentor) return res.status(404).json({ error: 'Mentor not found.' });
    if (mentor.availableSpots === 0) return res.status(400).json({ error: 'Mentor is fully booked.' });

    const existing = await prisma.mentorshipRequest.findUnique({
      where: { studentId_mentorId: { studentId, mentorId } },
    });
    if (existing) return res.status(400).json({ error: 'You have already sent a request to this mentor.' });

    const request = await prisma.mentorshipRequest.create({
      data: { studentId, mentorId, message: message?.trim() || null },
    });

    res.status(201).json(request);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// GET /api/mentorship/my-request/:mentorId , student checks their request status
router.get('/my-request/:mentorId', authenticateToken, async (req, res) => {
  const studentId = req.user.id;
  const { mentorId } = req.params;

  try {
    const request = await prisma.mentorshipRequest.findUnique({
      where: { studentId_mentorId: { studentId, mentorId } },
    });
    res.json(request ?? null);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// GET /api/mentorship/requests , mentor sees all incoming requests
router.get('/requests', authenticateToken, async (req, res) => {
  const mentorId = req.user.id;

  try {
    const requests = await prisma.mentorshipRequest.findMany({
      where: { mentorId },
      include: { student: { select: { id: true, name: true, email: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json(requests);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// PATCH /api/mentorship/request/:id , mentor accepts or rejects
router.patch('/request/:id', authenticateToken, async (req, res) => {
  const mentorId = req.user.id;
  const { id } = req.params;
  const { status } = req.body;

  if (!['accepted', 'rejected'].includes(status)) {
    return res.status(400).json({ error: 'Status must be accepted or rejected.' });
  }

  try {
    const request = await prisma.mentorshipRequest.findUnique({ where: { id } });
    if (!request) return res.status(404).json({ error: 'Request not found.' });
    if (request.mentorId !== mentorId) return res.status(403).json({ error: 'Not your request.' });
    if (request.status !== 'pending') return res.status(400).json({ error: 'Request already resolved.' });

    const [updated] = await prisma.$transaction([
      prisma.mentorshipRequest.update({ where: { id }, data: { status } }),
      ...(status === 'accepted'
        ? [prisma.mentor.update({
            where: { id: mentorId },
            data: { availableSpots: { decrement: 1 } },
          })]
        : []),
    ]);

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

module.exports = router;
