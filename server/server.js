const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
require("dotenv").config();  // FIRST LINE

const express = require("express");
const mongoose = require("mongoose");

dotenv.config();

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true }));


console.log(`this is my env:${process.env.MONGO_URI}`)
// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/songs', require('./routes/songs'));
app.use('/api/user', require('./routes/user'));
app.use('/api/recent', require('./routes/recent'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Melodix API running' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: err.message || 'Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🎵 Melodix server running on port ${PORT}`);
});
