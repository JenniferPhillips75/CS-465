
const mongoose = require('mongoose');

const dbURI = 'mongodb://127.0.0.1:27017/travlr';

const connect = () => {
    mongoose.connect(dbURI)
        .then(() => console.log('MongoDB connected successfully'))
        .catch((error) => console.error('MongoDB connection error:', error));
};

module.exports = { connect };
