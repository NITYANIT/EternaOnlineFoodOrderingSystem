// backend/routes/customer.js
const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/signup', (req, res) => {
  const { email, password } = req.body;
  const sql = 'SELECT * FROM customers WHERE email = ? AND password = ?';

  db.query(sql, [email, password], (err, result) => {
    if (err) return res.status(500).json({ message: 'Server error' });

    if (result.length > 0) {
      return res.status(200).json({ message: 'Login successful' });
    } else {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
  });
});


router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const sql = 'INSERT INTO customers (email, password) VALUES (?, ?)';

  db.query(sql, [email, password], (err, result) => {
    if (err) return res.status(500).json({ message: 'Signup failed' });

    return res.status(200).json({ message: 'Signup successful' });
  });
});

module.exports = router;
