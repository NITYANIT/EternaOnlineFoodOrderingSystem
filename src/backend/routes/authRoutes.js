const express = require('express');
const router = express.Router();
const { login } = require('../controllers/authController');

router.post('/restaurant-login', (req, res) => login(req, res, 'restaurant'));
router.post('/customer-login', (req, res) => login(req, res, 'customer'));

module.exports = router;
