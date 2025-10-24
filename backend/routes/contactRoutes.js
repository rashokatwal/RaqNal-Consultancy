const express = require('express');
const Contact = require('../models/contact.js');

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

router.get('/contacts', async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.status(200).json({ contacts });
    } catch (error) {
        console.error('Fetch contacts error:', error);
        res.status(500).json({ error: 'Failed to fetch contacts' });
    }
});

module.exports = router;