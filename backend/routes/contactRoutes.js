const express = require('express');
const Contact = require('../models/contact.js');
const verifyToken = require('../middleware/verifyToken.js');
const { requireAdmin } = require('../middleware/authorization.js');

const router = express.Router();

router.post('/submit-contact', async (req, res) => {
    try {
        const { name, email, phone, subject, message } = req.body; 
        const newContact = new Contact({
            name,
            email,
            phone,
            subject,
            message
        });
        const savedContact = await newContact.save();
        res.status(201).json({
            message: 'Contact submission successful',
            contactId: savedContact._id.toString(),
            contact: savedContact
        });
    } catch (error) {
        console.error('Contact submission error:', error);
        res.status(400).json({ error: error.message });
    }
});

router.get('/contacts', verifyToken, requireAdmin, async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.status(200).json({ contacts });
    } catch (error) {
        console.error('Fetch contacts error:', error);
        res.status(500).json({ error: 'Failed to fetch contacts' });
    }
});

router.patch('/contact/:id', verifyToken, requireAdmin, async (req, res) => {
    try {
        const allowedUpdates = ['read', 'replied'];
        const updates = Object.keys(req.body);
        const isValidOperation = updates.every(update => allowedUpdates.includes(update));

        if (!isValidOperation) {
            return res.status(400).json({
                success: false,
                message: 'Invalid updates! Only read and replied fields are allowed.'
            });
        }

        const message = await Contact.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!message) {
            return res.status(404).json({
                success: false,
                message: 'Message not found'
            });
        }

        res.json({
            success: true,
            message: 'Message updated successfully',
            data: message
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error updating message',
            error: error.message
        });
    }
});

router.delete('/contact/:id', verifyToken, requireAdmin, async (req, res) => {
    try {
        const message = await Contact.findByIdAndDelete(req.params.id);
        
        if (!message) {
            return res.status(404).json({
                success: false,
                message: 'Message not found'
            });
        }

        res.json({
            success: true,
            message: 'Message deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting message',
            error: error.message
        });
    }
});

router.patch('/contact/:id/unread', verifyToken, requireAdmin, async (req, res) => {
    try {
        const message = await Contact.findByIdAndUpdate(
            req.params.id,
            { read: false },
            { new: true, runValidators: true }
        );

        if (!message) {
            return res.status(404).json({
                success: false,
                message: 'Message not found'
            });
        }

        res.json({
            success: true,
            message: 'Message marked as unread',
            data: message
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error marking message as unread',
            error: error.message
        });
    }
});

router.patch('/contact/:id/not-replied', verifyToken, requireAdmin, async (req, res) => {
    try {
        const message = await Contact.findByIdAndUpdate(
            req.params.id,
            { replied: false },
            { new: true, runValidators: true }
        );

        if (!message) {
            return res.status(404).json({
                success: false,
                message: 'Message not found'
            });
        }

        res.json({
            success: true,
            message: 'Message marked as not replied',
            data: message
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error marking message as not replied',
            error: error.message
        });
    }
});

module.exports = router;