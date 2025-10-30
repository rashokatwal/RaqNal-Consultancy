const express = require('express');
const User = require("../models/user.js");
const verifyToken = require("../middleware/verifyToken.js");
const { requireAdmin } = require('../middleware/authorization.js');

const router = express.Router();

// POST application with files
router.get('/agents', verifyToken, requireAdmin, async (req, res) => {
    try {
        let { page = 1, limit = 10 } = req.query;

        page = parseInt(page);
        limit = parseInt(limit);

        const skip = (page - 1) * limit;

        const agents = await User.find({role: "agent"}, "_id firstName lastName email phone position status createdAt")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

        const total = agents.length;

        res.json({
        agents,
        total,
        page,
        totalPages: Math.ceil(total / limit),
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
});

router.get('/:id', verifyToken, requireAdmin, async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        res.json({ success: true, user });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching user',
            error: error.message
        });
    }
});

router.post('/create-agent', verifyToken, requireAdmin, async (req, res) => {
    console.log(req.user._id);
    try {
        const userData = {
            ...req.body,
            role: 'agent', // Force role to be agent
            createdBy: req.user._id // If you have authentication
        };

        const user = new User(userData);
        await user.save();

        // Return user without password
        const userResponse = user.toJSON();

        res.status(201).json({
            success: true,
            message: 'Agent created successfully',
            data: userResponse
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'Email already exists'
            });
        }
        res.status(400).json({
            success: false,
            message: 'Error creating agent',
            error: error.message
        });
    }
});

router.patch('/:id', verifyToken, requireAdmin, async (req, res) => {
    try {
        const allowedUpdates = ['firstName', 'lastName', 'email', 'phone', 'position'];
        const updates = Object.keys(req.body);
        const isValidOperation = updates.every(update => allowedUpdates.includes(update));

        if (!isValidOperation) {
            return res.status(400).json({
                success: false,
                message: 'Invalid updates!'
            });
        }

        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.json({
            success: true,
            message: 'User updated successfully',
            data: user
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'Email already exists'
            });
        }
        res.status(400).json({
            success: false,
            message: 'Error updating user',
            error: error.message
        });
    }
});

router.patch('/:id/disable', verifyToken, requireAdmin, async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            { status: 'disabled' },
            { new: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.json({
            success: true,
            message: 'User disabled successfully',
            data: user
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error disabling user',
            error: error.message
        });
    }
});

// PATCH enable user
router.patch('/:id/enable', verifyToken, requireAdmin, async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            { status: 'active' },
            { new: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.json({
            success: true,
            message: 'User enabled successfully',
            data: user
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error enabling user',
            error: error.message
        });
    }
});

// DELETE user
router.delete('/:id', verifyToken, requireAdmin, async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.json({
            success: true,
            message: 'User deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting user',
            error: error.message
        });
    }
});

module.exports = router;