const express = require('express');
const { triggerAlert, escalateAlert, resolveAlert, getActiveAlert } = require('../controllers/alert.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect);

router.post('/trigger', triggerAlert);
router.post('/escalate/:id', escalateAlert);
router.patch('/resolve/:id', resolveAlert);
router.get('/active', getActiveAlert);

module.exports = router;
