const express = require('express');
const prisma = require('../lib/prisma');

const router = express.Router();

// GET /DonatedBooks , all donated books with donor info
router.get('/DonatedBooks', async (req, res) => {
  try {
    const books = await prisma.bookDonation.findMany({
      include: {
        donatedBy: { select: { id: true, name: true, email: true } },
      },
    });
    // Add _id alias for frontend compatibility
    res.status(200).json(books.map(b => ({ ...b, _id: b.id })));
  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({ message: 'Failed to fetch books' });
  }
});

// GET /DonatedBooks/:id , single book detail
router.get('/DonatedBooks/:id', async (req, res) => {
  const book = await prisma.bookDonation.findUnique({ where: { id: req.params.id } });
  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }
  res.json({ ...book, _id: book.id });
});

module.exports = router;
