const express = require('express');
const { connectWearable, syncHeartRate } = require('../controllers/wearable.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.post('/connect', connectWearable);
router.post('/heartrate', syncHeartRate);

module.exports = router;
