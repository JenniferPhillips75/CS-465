
const express = require('express');
const router = express.Router();

const ctrl = require('../controllers/trvl');

router.get('/travel', ctrl.travel);
router.get('/api/trips', ctrl.tripsList);

module.exports = router;
