const express = require('express');
const { getNearbyMembers, reportArea, getHeatmap } = require('../controllers/community.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.get('/nearby', getNearbyMembers);
router.post('/report', reportArea);
router.get('/heatmap', getHeatmap);

module.exports = router;
