const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Routes (will be added later)
// app.use('/api/reviews', require('./routes/reviewRoutes'));

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'AI Code Reviewer API is running...' });
});

module.exports = app;
