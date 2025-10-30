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
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Check if user is active
        if (user.role == 'agent') {
          if (user.status !== 'active') {
            return res.status(401).json({
                success: false,
                message: 'Your account has been disabled. \nPlease contact administrator.'
            });
          }
        }

        // Check password
        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Update last login
        user.lastLogin = new Date();
        await user.save();

        // Generate JWT token
        const token = jwt.sign(
            { 
                id: user._id,
                role: user.role,
            },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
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

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error during login',
            error: error.message
        });
    }
});

router.post('/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName, position, phone } = req.body;
    const role = 'admin';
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
})

// router.post('/create-agent', verifyToken, requireAdmin, async (req, res) => {
//   try {
//     const { email, password, firstName, lastName, position, phone } = req.body;
//     const role = 'agent';

//     // Check if user already exists
//     const existingUser = await User.findOne({ email });
//     if (existingUser) return res.status(400).json({ message: 'User already exists' });

//     // Save user to DB
//     const newUser = new User({
//       email,
//       password,
//       role,
//       firstName,
//       lastName,
//       position,
//       phone
//     });

//     await newUser.save();

//     res.status(201).json({ message: 'User registered successfully' });

//   } catch (err) {
//     console.log(err);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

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