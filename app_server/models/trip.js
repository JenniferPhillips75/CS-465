
const mongoose = require('mongoose');

// Define the Trip schema
const tripSchema = new mongoose.Schema({
    code: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    length: {
        type: String,
        required: true
    },
    start: {
        type: Date,
        required: true
    },
    resort: {
        type: String,
        required: true
    },
    perPerson: {
        type: Number,
        required: true,
        min: 0
    },
    image: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    }
});

// Create the Trip model
const Trip = mongoose.model('Trip', tripSchema);

module.exports = Trip;
