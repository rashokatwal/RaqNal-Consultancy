const express = require('express');
// const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const router = express.Router();
const dotenv = require('dotenv');
const verifyToken = require('../middleware/verifyToken');
const { requireAdmin } = require('../middleware/authorization');

dotenv.config();

// POST /api/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    // Create JWT
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.post('/create-agent', verifyToken, requireAdmin, async (req, res) => {
  try {
    const { email, password, firstName, lastName, position, phone } = req.body;
    const role = 'agent';

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    // Save user to DB
    const newUser = new User({
      email,
      password,
      role,
      firstName,
      lastName,
      position,
      phone
    });

    await newUser.save();

    res.status(201).json({ message: 'User registered successfully' });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/session', verifyToken, (req, res) => {
  try {
    const user = req.user;
    if (user) {
      res.json({ user });
    }
    else {
      res.status(200).json({ message: 'No active session' });
    }
  }
  catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
})

module.exports = router;