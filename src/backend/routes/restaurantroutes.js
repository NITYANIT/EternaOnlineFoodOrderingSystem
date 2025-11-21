// backend/routes/restaurantRoutes.js
const express = require('express');
const router = express.Router();
const db = require('../db');


router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const sql = 'INSERT INTO restaurants (email, password) VALUES (?, ?)';

  db.query(sql, [email, password], (err, result) => {
    if (err) return res.status(500).json({ message: 'Signup failed' });

    return res.status(200).json({ message: 'Signup successful' });
  });
});

module.exports = router;




