const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Contact name is required'],
        trim: true,
        maxlength: [100, 'Name cannot exceed 100 characters']
    },
    email: {
        type: String,
        required: [true, 'Contact email is required'],
        trim: true,
        maxlength: [100, 'Email cannot exceed 100 characters'],
        match: [/.+@.+\..+/, 'Please enter a valid email address']
    },
    phone: {
        type: String,
        trim: true,
        maxlength: [20, 'Phone number cannot exceed 20 characters']
    },
    subject: {
        type: String,
        required: [true, 'Contact subject is required'],
        trim: true,
        maxlength: [150, 'Subject cannot exceed 150 characters']
    },
    message: {
        type: String,   
        required: [true, 'Contact message is required'],
        trim: true,
        maxlength: [2000, 'Message cannot exceed 2000 characters']
    }
}, { 
    timestamps: true 
});

module.exports = mongoose.model('Contact', contactSchema, 'contacts');