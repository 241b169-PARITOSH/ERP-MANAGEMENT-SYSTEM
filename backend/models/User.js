const mongoose = require('mongoose');

// This is the blueprint for a User account
const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { 
        type: String, 
        enum: ['Admin', 'Sales', 'Purchase', 'Inventory'], 
        default: 'Sales' // If no role is selected, they default to Sales
    }
}, { timestamps: true }); // Automatically tracks when a user was created

module.exports = mongoose.model('User', UserSchema);