const express = require('express');
const multer = require('multer');
const path = require('path');
const prisma = require('../lib/prisma');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + path.extname(file.originalname));
  },
});
const upload = multer({ storage, limits: { fileSize: 50 * 1024 * 1024 } });

// Reshape flat Prisma mentor row → nested shape the frontend expects
function formatMentor(mentor) {
  const { contactWebsite, contactLinkedin, mentorshipDescription, mentorshipBenefits, reviewCount, ...rest } = mentor;
  return {
    ...rest,
    _id: mentor.id,
    reviews: reviewCount,
    contact: { website: contactWebsite, linkedin: contactLinkedin },
    mentorshipPlan: { description: mentorshipDescription, benefits: mentorshipBenefits },
  };
}

// POST /profile , update mentor profile
router.post('/profile', authenticateToken, upload.single('profileImage'), async (req, res) => {
  try {
    const mentorId = req.user?.id;
    if (!mentorId) {
      return res.status(400).json({ message: 'Mentor ID not found in token' });
    }

    const {
      name, position, company, location, about,
      skills, mentorshipPlanDescription, mentorshipPlanBenefits,
      contactWebsite, contactLinkedin, availableSpots, responseTime, isActive,
    } = req.body;

    const data = {
      ...(name && { name }),
      ...(position !== undefined && { position }),
      ...(company !== undefined && { company }),
      ...(location !== undefined && { location }),
      ...(about !== undefined && { about }),
      ...(skills !== undefined && { skills: skills.split(',').map(s => s.trim()).filter(Boolean) }),
      ...(mentorshipPlanDescription !== undefined && { mentorshipDescription: mentorshipPlanDescription }),
      ...(mentorshipPlanBenefits !== undefined && {
        mentorshipBenefits: mentorshipPlanBenefits.split(',').map(s => s.trim()).filter(Boolean),
      }),
      ...(contactWebsite !== undefined && { contactWebsite }),
      ...(contactLinkedin !== undefined && { contactLinkedin }),
      ...(availableSpots !== undefined && { availableSpots: parseInt(availableSpots, 10) }),
      ...(responseTime !== undefined && { responseTime }),
      ...(isActive !== undefined && { isActive: isActive === 'true' || isActive === true }),
      ...(req.file && { profileImage: `/uploads/${req.file.filename}` }),
    };

    const existing = await prisma.mentor.findUnique({ where: { id: mentorId } });
    if (!existing) {
      return res.status(404).json({ message: 'Mentor profile not found' });
    }

    const mentor = await prisma.mentor.update({ where: { id: mentorId }, data });
    res.status(200).json({ message: 'Profile updated', mentor: formatMentor(mentor) });
  } catch (err) {
    console.error('Mentor Profile Error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /me/:id , get mentor by id (no auth required)
router.get('/me/:id', async (req, res) => {
  try {
    const mentor = await prisma.mentor.findUnique({
      where: { id: req.params.id },
      select: {
        id: true, name: true, email: true, position: true, company: true,
        profileImage: true, location: true, rating: true, reviewCount: true,
        skills: true, about: true, mentorshipDescription: true, mentorshipBenefits: true,
        contactWebsite: true, contactLinkedin: true, isActive: true,
        responseTime: true, availableSpots: true, createdAt: true, updatedAt: true,
      },
    });
    if (!mentor) return res.status(404).json({ message: 'Mentor not found' });
    res.json(formatMentor(mentor));
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// GET /all-mentors , active mentors for browse page
router.get('/all-mentors', async (req, res) => {
  try {
    const mentors = await prisma.mentor.findMany({
      where: { isActive: true },
      select: {
        id: true, name: true, profileImage: true, position: true,
        rating: true, reviewCount: true, skills: true, about: true,
        contactWebsite: true, availableSpots: true,
      },
    });
    res.json(mentors.map(formatMentor));
  } catch (err) {
    console.error('Error fetching mentors', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
