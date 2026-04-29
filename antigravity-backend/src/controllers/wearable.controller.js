const User = require('../models/User');

exports.connectWearable = async (req, res) => {
  const { deviceId } = req.body;

  try {
    const user = await User.findById(req.user._id);
    user.wearableDeviceId = deviceId;
    await user.save();

    res.json({ success: true, message: 'Wearable device linked successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.syncHeartRate = async (req, res) => {
  const { bpm, timestamp } = req.body;

  try {
    // In real app, we'd store history in a HeartRate model
    // For demo, we check for critical spike
    if (bpm > 150) {
      // Potentially trigger alert logic here
      console.log(`CRITICAL HEART RATE SPIKE: ${bpm} BPM for user ${req.user._id}`);
    }

    res.json({ success: true, bpm, status: bpm > 100 ? 'elevated' : 'normal' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
