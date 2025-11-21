const express = require('express');
const router = express.Router();
const db = require('../db');

// POST /feedback
router.post('/feedback', (req, res) => {
  const { rating, feedback } = req.body;
   if (!rating || !feedback) {
    return res.status(400).json({ message: 'Rating and feedback are required' });
  }
  const sql = 'INSERT INTO feedback (rating, feedback) VALUES (?, ?)';
  
  db.query(sql, [rating, feedback], (err, result) => {
    if (err) return res.status(500).json({ message: 'Error saving feedback' });
    return res.status(200).json({ message: 'Feedback saved successfully' });
  });
});

module.exports = router;
