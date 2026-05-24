import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS with support for credentials/custom headers if needed
app.use(cors({
  origin: '*', // For portfolio demo, accept requests from any origin (e.g. Vite dev servers)
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Body parser
app.use(express.json());

// Base diagnostics endpoint
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    message: 'Secure Authentication Server API',
    database: mongoose.connection.readyState === 1 ? 'MongoDB' : 'Local JSON-File Database Fallback',
    timestamp: new Date().toISOString()
  });
});

// Register routes
app.use('/api/auth', authRoutes);

// Global Error Handler Middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'An internal server error occurred!',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

// Connect to MongoDB if MONGO_URI is configured
const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI) {
    console.log('\n===============================================================');
    console.log('💡 DATABASE WARNING: No MONGO_URI provided in environmental keys.');
    console.log('📂 Fallback: System is running on the Local JSON File Database.');
    console.log('📂 Users will be loaded and saved into: server/data/users.json');
    console.log('===============================================================\n');
    return;
  }

  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(mongoURI);
    console.log('\n===============================================================');
    console.log('🚀 DATABASE CONNECTED: Successfully connected to MongoDB.');
    console.log('===============================================================\n');
  } catch (error) {
    console.log('\n===============================================================');
    console.log('🔴 DATABASE ERROR: Could not connect to MongoDB.');
    console.log('📂 Fallback: System is automatically using Local JSON File DB.');
    console.log(`🔴 Details: ${error.message}`);
    console.log('===============================================================\n');
  }
};

// Start the server
app.listen(PORT, async () => {
  console.log(`🔓 Auth System Backend running on port: ${PORT}`);
  await connectDB();
});
