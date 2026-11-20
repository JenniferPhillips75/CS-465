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

module.exports = {
    travel
};