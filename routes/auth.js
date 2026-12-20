// public/routes/auth.js
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();

const AdminMongo = require('../models/Admin');
const router = express.Router();

/**
 * POST /auth/login (MongoDB Only)
 */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password ||
      email.length > 254 ||
      password.length > 128
    ) {
      return res.status(400).json({ message: 'Valid email and password required' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const admin = await AdminMongo.findOne({ email: normalizedEmail });
    if (!admin) return res.status(401).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, admin.password_hash);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const tokenPayload = { id: admin._id, email: admin.email, db: 'MongoDB' };
    const token = jwt.sign(tokenPayload, process.env.JWT_SECRET, { expiresIn: '2h' });

    res.cookie('auth_token', token, {
      httpOnly: true,
      sameSite: 'Strict',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 2 * 60 * 60 * 1000,
    });

    res.json({ message: 'Login successful', token });
  } catch (err) {
    console.error('Auth login error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * POST /auth/logout
 */
router.post('/logout', (req, res) => {
  res.clearCookie('auth_token', {
    httpOnly: true,
    sameSite: 'Strict',
    secure: process.env.NODE_ENV === 'production'
  });
  res.json({ message: 'Logged out' });
});

/**
 * GET /auth/verify
 */
router.get('/verify', (req, res) => {
  const token = req.cookies?.auth_token || (req.headers['authorization']?.split(' ')[1]);
  if (!token) return res.status(401).json({ valid: false });

  jwt.verify(token, process.env.JWT_SECRET, (err, payload) => {
    if (err) return res.status(403).json({ valid: false });
    res.json({ valid: true, user: { id: payload.id, email: payload.email } });
  });
});

module.exports = router;
