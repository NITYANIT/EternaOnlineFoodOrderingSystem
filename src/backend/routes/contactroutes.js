const express = require('express');
const router = express.Router();
const db = require('../db');

// POST /contact
router.post('/submit', (req, res) => {
  const { name, email, message } = req.body;
  const sql = 'INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)';
  db.query(sql, [name, email, message], (err, result) => {
    if (err) return res.status(500).json({ message: 'Failed to save message' });
    res.status(200).json({ message: 'Message submitted successfully' });
  });
});

module.exports = router;
