
const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');
const { expressjwt: jwt } = require('express-jwt');

// JWT authentication middleware
const authenticate = jwt({
    secret: process.env.JWT_SECRET,
    algorithms: ['HS256']
});

// Get all trips
router.get('/trips', tripsController.tripsList);

// Get one trip by code
router.get('/trips/:tripCode', tripsController.tripsFindByCode);

// Add a trip (authentication required)
router.post('/trips', authenticate, tripsController.tripsAddTrip);

// Update a trip (authentication required)
router.put('/trips/:tripCode', authenticate, tripsController.tripsUpdateTrip);

// Delete a trip
router.delete('/trips/:tripCode', tripsController.tripsDeleteTrip);

module.exports = router;
