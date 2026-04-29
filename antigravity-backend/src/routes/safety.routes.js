const express = require('express');
const { getSafetyScore, analyzeBehavior, createCheckInPrompt, respondToCheckIn, detectShadow, chatWithAI } = require('../controllers/safety.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.get('/score', getSafetyScore);
router.post('/analyze-behavior', analyzeBehavior);
router.post('/detect-shadow', detectShadow);
router.post('/chat', chatWithAI);
router.post('/checkin-prompt', createCheckInPrompt);
router.patch('/checkin/:id', respondToCheckIn);

module.exports = router;
