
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

// POST a new trip
const tripsAddTrip = async (req, res) => {
    try {
        const trip = await Trip.create(req.body);
        res.status(201).json(trip);
    } catch (error) {
        console.error('Error adding trip:', error);
        res.status(400).json({
            message: 'Unable to add trip',
            error: error.message
        });
    }
};

// PUT update an existing trip
const tripsUpdateTrip = async (req, res) => {
    try {
        const trip = await Trip.findOneAndUpdate(
            { code: req.params.tripCode },
            req.body,
            { new: true, runValidators: true }
        );

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        res.status(200).json(trip);
    } catch (error) {
        console.error('Error updating trip:', error);
        res.status(400).json({
            message: 'Unable to update trip',
            error: error.message
        });
    }
};

// DELETE a trip
const tripsDeleteTrip = async (req, res) => {
    try {
        const trip = await Trip.findOneAndDelete({
            code: req.params.tripCode
        });

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        res.status(200).json({
            message: 'Trip deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting trip:', error);
        res.status(500).json({
            message: 'Unable to delete trip'
        });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
    tripsDeleteTrip
};
