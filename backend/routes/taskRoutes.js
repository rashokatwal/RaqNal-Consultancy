const express = require('express');
const Application = require("../models/application.js");
const verifyToken = require("../middleware/verifyToken.js");
const User = require('../models/user.js');
const { requireAdmin } = require("../middleware/authorization.js");
const Task = require('../models/task.js');

const router = express.Router();

router.post('/task/create', verifyToken, requireAdmin, async (req, res) => {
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

router.put('/task/:taskId', verifyToken, requireAdmin, async (req, res) => {
    try {
        const { taskId } = req.params;
        const task = await Task.findById(taskId);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        // Only admin or assigned agent can update the task
        // if (req.user.role !== 'admin' && task.assignedTo.toString() !== req.user.id) {
        //     return res.status(403).json({ message: 'Access denied' });
        // }

        const { status } = req.body;
        if (status) {
            task.status = status;
        }
        const updatedTask = await task.save();
        res.status(200).json({ message: 'Task updated successfully', task: updatedTask });
    }
    catch (error) {
        console.error('Error updating task:', error);
        res.status(500).json({ message: 'Server error', error });
    }
})

router.delete('/task/:taskId', verifyToken, requireAdmin, async (req, res) => {
    try {
        const { taskId } = req.params;
        const task = await Task.findById(taskId);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        await Task.findByIdAndDelete(taskId);
        res.status(200).json({ message: 'Task deleted successfully' });
    }
    catch (error) {
        console.error('Error deleting task:', error);
        res.status(500).json({ message: 'Server error', error });
    }
});

router.get('/tasks', verifyToken, async (req, res) => {
    console.log("Fetching tasks for user:", req.user);
    try {
        let tasks;
        if (req.user.role === 'admin') {
            tasks = await Task.find().populate('assignedTo', 'firstName lastName email').populate('relatedApplication', 'status fullName email preferredCountry preferredCourse').populate('createdBy', 'firstName lastName email');
        }
        else if (req.user.role === 'agent') {
            tasks = await Task.find({ assignedTo: req.user.id }).populate('assignedTo', 'firstName lastName email').populate('relatedApplication', 'status fullName email preferredCountry preferredCourse').populate('createdBy', 'firstName lastName email');
        }
        else {
            return res.status(403).json({ message: 'Access denied' });
        }
        console.log(tasks);
        res.status(200).json({ tasks });
    }
    catch (error) {
        console.error('Error fetching tasks:', error);
        res.status(500).json({ message: 'Server error', error });
    }
})

// router.get('/tasks/assigned/:userId', verifyToken, async (req, res) => {
//     try {
//         const { userId } = req.params;
//         const tasks = await Task.find({ assignedTo: userId }).populate('assignedTo', 'firstName lastName email').populate('relatedApplication', 'applicantName status').populate('createdBy', 'firstName lastName email');
//         res.status(200).json({ tasks });
//     }
//     catch (error) {
//         console.error('Error fetching tasks for user:', error);
//         res.status(500).json({ message: 'Server error', error });
//     }
// })

module.exports = router;