//server.js
const express = require('express');
const cors = require('cors');
const customerRoutes = require('./routes/customer');
const restaurantroutes = require('./routes/restaurantroutes');
const contactroutes=require('./routes/contactroutes');
const feedbackRoutes=require('./routes/feeedbackroutes');
const bodyParser = require('body-parser');
require('dotenv').config(); // To load .env variables

const app = express();
const PORT = process.env.PORT || 8080;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use('/restaurant', restaurantroutes);
app.use('/customer', customerRoutes);
app.use('/contact', contactroutes);
app.use('/feedback', feedbackRoutes);
// Connect to MySQL
const db = require('./db');

app.get('/', (req, res) => {
  res.send('API is running 🚀');
});

// Routes
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes); // http://localhost:5000/api/auth/login etc.

// const restaurantRoutes = require('./routes/restaurantroutes');
// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
