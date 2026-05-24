import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Helper: Generate JWT Token
const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET || 'portfolio_auth_secret_key_xyz123_change_me_in_production',
    { expiresIn: '24h' }
  );
};

// -------------------------------------------------------------
// POST /api/auth/signup
// Description: Register a new user
// -------------------------------------------------------------
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1. Basic validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // 2. Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address' });
    }

    // 3. Password length validation
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    // 4. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'A user with this email already exists' });
    }

    // 5. Hash password
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 6. Create user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // 7. Generate JWT
    const token = generateToken(newUser._id || newUser.id);

    // 8. Return credentials
    res.status(201).json({
      success: true,
      message: 'Account registered successfully!',
      token,
      user: {
        id: newUser._id || newUser.id,
        name: newUser.name,
        email: newUser.email,
        dbType: User.getDatabaseType(),
      },
    });
  } catch (error) {
    console.error('Signup Error:', error);
    res.status(500).json({
      message: 'Server error during signup. Please try again.',
      error: error.message,
    });
  }
});

// -------------------------------------------------------------
// POST /api/auth/login
// Description: Authenticate user & get token
// -------------------------------------------------------------
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Basic validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // 2. Locate user in DB
    const user = await User.findOne({ email });
    if (!user) {
      // Intentionally generic message for security, but informative for testing
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // 3. Match passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // 4. Generate JWT
    const token = generateToken(user._id || user.id);

    // 5. Return success payload
    res.status(200).json({
      success: true,
      message: 'Logged in successfully!',
      token,
      user: {
        id: user._id || user.id,
        name: user.name,
        email: user.email,
        dbType: User.getDatabaseType(),
      },
    });
  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({
      message: 'Server error during login. Please try again.',
      error: error.message,
    });
  }
});

// -------------------------------------------------------------
// GET /api/auth/me
// Description: Fetch current user profile (Protected Route)
// -------------------------------------------------------------
router.get('/me', protect, async (req, res) => {
  try {
    // Find user using validated request context
    const user = await User.findById(req.userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id || user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        dbType: User.getDatabaseType(),
      },
    });
  } catch (error) {
    console.error('Profile Error:', error);
    res.status(500).json({
      message: 'Server error retrieving user data.',
      error: error.message,
    });
  }
});

export default router;
