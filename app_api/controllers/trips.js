
const Trip = require('../../app_server/models/trip');

// GET all trips
const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({});
        res.status(200).json(trips);
    } catch (error) {
        console.error('Error retrieving trips:', error);
        res.status(500).json({
            message: 'Unable to retrieve trips'
        });
    }
};

// GET one trip by its code
const tripsFindByCode = async (req, res) => {
    try {
        const trip = await Trip.findOne({
            code: req.params.tripCode
        });

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        res.status(200).json(trip);
    } catch (error) {
        console.error('Error retrieving trip:', error);
        res.status(500).json({
            message: 'Unable to retrieve trip'
        });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};
