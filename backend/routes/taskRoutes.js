const express = require('express');
const Application = require("../models/application.js");
const verifyToken = require("../middleware/verifyToken.js");
const User = require('../models/user.js');
const fs = require("fs");
const path = require('path');
const { requireAdmin, requireAgent, checkApplicationAccess } = require("../middleware/authorization.js");
const Task = require('../models/task.js');

const router = express.Router();

router.post('/task/create', verifyToken, requireAdmin, async (req, res) => {
    console.log("Creating task with data:", req.body);
    try {
        const { title, description, status, deadline, assignedTo, relatedApplication } = req.body;
        if (!title || !description || !assignedTo || !relatedApplication) {
            return res.status(400).json({ message: 'Title, description, assignedTo, and relatedApplication are required.' });
        }
        
        // Verify assignedTo user exists and is an agent
        const agent = await User.findById(assignedTo);
        if (!agent || agent.role !== 'agent') {
            return res.status(400).json({ message: 'Assigned user must be a valid agent.' });
        }
        // Verify relatedApplication exists
        const application = await Application.findById(relatedApplication);
        if (!application) {
            return res.status(400).json({ message: 'Related application not found.' });
        }
        // Create new task
        const newTask = new Task({
            title,
            description,
            deadline,
            assignedTo,
            relatedApplication,
            createdBy: req.user.id
        });
        const savedTask = await newTask.save();
        res.status(201).json({ message: 'Task created successfully', task: savedTask });
    }
    catch (error) {
        console.error('Error creating task:', error);
        res.status(500).json({ message: 'Server error', error });
    }
})

module.exports = router;