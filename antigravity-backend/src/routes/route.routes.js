const express = require('express');
const { getSafeRoute } = require('../controllers/route.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.post('/safe', getSafeRoute);

module.exports = router;
