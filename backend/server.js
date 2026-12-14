const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

// Load Environment Variables
dotenv.config();

// Connect to MongoDB Database
connectDB();

const app = express();

// Middleware
app.use(cors({
  origin: '*', // Allow all origins in local dev environment
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Base API Status Route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Stayza REST API is active and running!',
    timestamp: new Date().toISOString()
  });
});

// Import Routes
const authRoutes = require('./routes/authRoutes');
const listingRoutes = require('./routes/listingRoutes');
const visitRoutes = require('./routes/visitRoutes');
const userRoutes = require('./routes/userRoutes');

// Mount API Routes
app.use('/api/auth', authRoutes);
app.use('/api/listings', listingRoutes);
app.use('/api/visits', visitRoutes);
app.use('/api/users', userRoutes);

// Global Error Handler Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Stayza Backend Server running on http://localhost:${PORT}`);
});
