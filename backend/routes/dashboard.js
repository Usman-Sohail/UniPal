const express = require('express');
const prisma = require('../lib/prisma');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// GET /dashboard_data — user info + review count
router.get('/dashboard_data', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;

    const [user, reviewCount] = await Promise.all([
      prisma.user.findUnique({
        where: { id: userId },
        select: { name: true, email: true },
      }),
      prisma.teacherReview.count({ where: { userId } }),
    ]);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ user, reviewCount });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    res.status(500).json({ message: 'Error fetching dashboard data', error: error.message });
  }
});

// PUT /profile — update user profile
router.put('/profile', authenticateToken, async (req, res) => {
  try {
    const { username, email, avatar } = req.body;

    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    await prisma.user.update({
      where: { id: req.user.id },
      data: {
        ...(username && { name: username }),
        ...(email && { email }),
        ...(avatar && { avatar }),
      },
    });

    res.json({ message: 'Profile updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error updating profile' });
  }
});

// POST /DonateBook — donate a book (auth required)
router.post('/DonateBook', authenticateToken, async (req, res) => {
  try {
    const { title, author, condition, availability, EmailAddress, PhoneNumber, preferredContactMethod } = req.body;

    if (!title || !author || !condition || !availability || !EmailAddress || !PhoneNumber || !preferredContactMethod) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existing = await prisma.bookDonation.findFirst({ where: { title, author } });
    if (existing) {
      return res.status(400).json({ message: 'This book has already been donated.' });
    }

    const book = await prisma.bookDonation.create({
      data: {
        title,
        author,
        condition,
        availability,
        emailAddress: EmailAddress,
        phoneNumber: PhoneNumber,
        preferredContactMethod,
        donatedById: req.user.id,
      },
    });

    res.status(201).json({ message: 'Book donated successfully', bookID: book.id, book });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error, please try again later.' });
  }
});

module.exports = router;
