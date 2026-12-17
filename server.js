import 'dotenv/config';                    // must be the first import so .env loads early
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import connectDB from './config/db.js';    // .js extension is required

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// ===== Middleware =====
app.use(cors());           // allow requests from the frontend
app.use(express.json());   // parse JSON request bodies

// ===== Routes =====
// Health check: confirms that the server and database are working
app.get('/api/health', (req, res) => {
  // readyState 1 means "connected"
  const dbConnected = mongoose.connection.readyState === 1;
  if (dbConnected) {
    res.json({ status: 'OK', message: 'Server and database are running' });
  } else {
    res.status(500).json({ status: 'ERROR', message: 'Database not connected' });
  }
});

// Employee routes will be added in the next step

// ===== 404 handler (unknown routes) =====
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// ===== Global error handler =====
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

// ===== Start server =====
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});