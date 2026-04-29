const Evidence = require('../models/Evidence');
const Alert = require('../models/Alert');

exports.uploadEvidence = async (req, res) => {
  const { alertId } = req.body;
  const file = req.file;

  try {
    let evidence = await Evidence.findOne({ alertId });
    
    if (!evidence) {
      evidence = await Evidence.create({
        alertId,
        userId: req.user._id,
        files: []
      });
    }

    // Simulate Cloudinary Upload
    // In real app: cloudinary.uploader.upload_stream(...)
    const simulatedUrl = `https://res.cloudinary.com/antigravity/video/upload/v12345/${file.originalname}`;
    
    evidence.files.push({
      url: simulatedUrl,
      type: file.mimetype.startsWith('video') ? 'video' : 'audio',
      sizeBytes: file.size,
      uploadedAt: new Date()
    });

    await evidence.save();

    res.status(201).json({ success: true, data: evidence });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getEvidenceByAlert = async (req, res) => {
  const { alertId } = req.params;

  try {
    const evidence = await Evidence.findOne({ alertId });
    res.json({ success: true, data: evidence });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.generateLegalReport = async (req, res) => {
  const { alertId } = req.params;

  try {
    const evidence = await Evidence.findOne({ alertId });
    if (!evidence) return res.status(404).json({ success: false, error: 'No evidence found' });

    // Simulate PDF generation
    evidence.reportGenerated = true;
    evidence.reportUrl = `https://antigravity.io/reports/INCIDENT_${alertId}.pdf`;
    await evidence.save();

    res.json({ success: true, url: evidence.reportUrl });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.deleteEvidence = async (req, res) => {
  res.status(403).json({ success: false, error: 'Evidence is immutable and cannot be deleted.' });
};
