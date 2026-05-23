const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const prisma = require('../lib/prisma');

const router = express.Router();

router.post('/register-mentor', async (req, res) => {
  const { name, email, password, confirmPassword } = req.body;

  try {
    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match' });
    }

    const existing = await prisma.mentor.findUnique({ where: { email } });
    if (existing) {
      return res.status(400).json({ error: 'Mentor already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await prisma.mentor.create({ data: { name, email, password: hashedPassword } });

    res.status(201).json({ message: 'Mentor registered successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.post('/login-mentor', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  try {
    const mentor = await prisma.mentor.findUnique({ where: { email } });
    if (!mentor) {
      return res.status(400).json({ error: 'Mentor not found' });
    }

    const isMatch = await bcrypt.compare(password, mentor.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: mentor.id, email: mentor.email },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    const { password: _, ...mentorData } = mentor;
    res.status(200).json({ message: 'Login successful', token, mentor: mentorData });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
