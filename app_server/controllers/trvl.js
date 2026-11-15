
const mongoose = require('mongoose');
const Trip = require('../models/trip');

// GET travel view
const travel = async (req, res) => {
    try {
        const trips = await Trip.find({}).lean();

        res.render('travel', {
            title: 'Travlr Getaways',
            trips: trips
        });
    } catch (error) {
        console.error('Error retrieving trips:', error);
        res.status(500).send('Unable to retrieve trips');
    }
};

// GET trips as JSON
const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({}).lean();
        res.status(200).json(trips);
    } catch (error) {
        console.error('Error retrieving trips:', error);
        res.status(500).json({ message: 'Unable to retrieve trips' });
    }
};

module.exports = {
    travel,
    tripsList
};
