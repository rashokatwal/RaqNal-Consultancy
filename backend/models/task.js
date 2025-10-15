const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Task title is required'],
        trim: true,
        maxlength: [100, 'Title cannot exceed 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Task description is required'],
        trim: true,
        maxlength: [1000, 'Description cannot exceed 1000 characters']
    },
    status: {
        type: String,
        enum: {
            values: ['pending', 'in-progress', 'completed'],
            message: 'Status must be pending, in-progress, or completed'
        },
        default: 'pending'
    },
    deadline: {
        type: Date,
        validate: {
            validator: function(value) {
                if (!value) return true; // Optional field
                return value > new Date();
            },
            message: 'Deadline must be in the future'
        }
    },
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Assigned user is required']
    },
    relatedApplication: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Application',
        required: [true, 'Related application is required']
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { 
    timestamps: true 
});

taskSchema.index({ assignedTo: 1, status: 1 });
taskSchema.index({ relatedApplication: 1 });
taskSchema.index({ deadline: 1 });

module.exports = mongoose.model('Task', taskSchema, 'tasks');