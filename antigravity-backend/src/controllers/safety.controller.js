const SafetyScore = require('../models/SafetyScore');
const User = require('../models/User');
const CheckIn = require('../models/CheckIn');
const { analyzeBehaviorRisk, detectShadowPattern, processChatCommand } = require('../services/ai.service');

exports.getSafetyScore = async (req, res) => {
  try {
    const score = await SafetyScore.findOne({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, data: score || { score: 75, recommendation: 'Stable' } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.analyzeBehavior = async (req, res) => {
  const { lat, lng, timestamp } = req.body;
  
  try {
    const user = await User.findById(req.user._id);
    const analysis = await analyzeBehaviorRisk(user, { lat, lng }, timestamp);
    
    // Save new safety score entry
    const newScore = await SafetyScore.create({
      userId: req.user._id,
      score: analysis.score,
      recommendation: analysis.recommendation,
      factors: {
        locationRisk: analysis.score > 50 ? 30 : 10,
        timeRisk: new Date(timestamp).getHours() > 22 ? 40 : 10
      }
    });

    res.json({ success: true, data: newScore });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.createCheckInPrompt = async (req, res) => {
  try {
    const checkIn = await CheckIn.create({
      userId: req.user._id,
      scheduledAt: new Date(Date.now() + 5 * 60 * 1000), // 5 min from now
      status: 'pending',
      message: 'AntiGravity: Behavioral deviation detected. Are you safe?'
    });
    res.status(201).json({ success: true, data: checkIn });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.detectShadow = async (req, res) => {
  const { locationHistory } = req.body;
  
  try {
    const analysis = await detectShadowPattern(locationHistory);
    res.json({ success: true, data: analysis });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.chatWithAI = async (req, res) => {
  const { message } = req.body;
  
  try {
    const analysis = await processChatCommand(message);
    res.json({ success: true, data: analysis });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.respondToCheckIn = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  try {
    const checkIn = await CheckIn.findById(id);
    if (!checkIn) return res.status(404).json({ success: false, error: 'Check-in not found' });
    
    checkIn.status = status;
    checkIn.respondedAt = Date.now();
    await checkIn.save();
    
    res.json({ success: true, data: checkIn });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
