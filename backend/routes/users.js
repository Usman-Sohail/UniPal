const express = require('express');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.get('/me', authenticateToken, (req, res) => {
  res.status(200).json(req.user);
});

module.exports = router;
