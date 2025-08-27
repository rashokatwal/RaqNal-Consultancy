const express = require('express');
const User = require("../models/user.js");
const verifyToken = require("../middleware/verifyToken.js");

const router = express.Router();

// POST application with files
router.get('/agents', verifyToken, async (req, res) => {
    try {
        let { page = 1, limit = 10 } = req.query;

        page = parseInt(page);
        limit = parseInt(limit);

        const skip = (page - 1) * limit;

        const agents = await User.find({role: "agent"}, "_id firstName lastName email position createdAt")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

        const total = await User.countDocuments();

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

module.exports = router;