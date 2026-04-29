const express = require('express');
const { uploadEvidence, getEvidenceByAlert, generateLegalReport, deleteEvidence } = require('../controllers/evidence.controller');
const { protect } = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware');

const router = express.Router();

router.use(protect);

router.post('/upload', upload.single('file'), uploadEvidence);
router.get('/:alertId', getEvidenceByAlert);
router.post('/generate-report/:alertId', generateLegalReport);
router.delete('/:evidenceId', deleteEvidence);

module.exports = router;
