
const express = require('express');
const router = express.Router();

const authController = require('../controllers/authentication');

// Register a new user
router
    .route('/register')
    .post(authController.register);

// Log in an existing user
router
    .route('/login')
    .post(authController.login);

module.exports = router;
