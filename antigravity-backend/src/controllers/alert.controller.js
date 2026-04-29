const Alert = require('../models/Alert');
const User = require('../models/User');
const { getIO } = require('../config/socket');
const { sendEmergencySMS } = require('../services/twilio.service');

exports.triggerAlert = async (req, res) => {
  const { level, triggerType, location } = req.body;
  const userId = req.user._id;

  try {
    const alert = await Alert.create({
      userId,
      level,
      triggerType,
      location: {
        ...location,
        type: 'Point',
        coordinates: (location.lng !== undefined && location.lat !== undefined) 
          ? [location.lng, location.lat] 
          : [0, 0]
      },
      status: 'active',
      autoEscalateAt: new Date(Date.now() + 5 * 60 * 1000) // 5 minutes
    });

    // Notify trusted contacts
    const user = await User.findById(userId);
    const contacts = user.trustedContacts.filter(c => c.notifyOnLevel <= level);
    
    for (const contact of contacts) {
      const message = `🚨 EMERGENCY ALERT from AntiGravity: ${user.name} has triggered a Level ${level} alert. 
      Location: ${location.address || 'Unknown'}. 
      Track here: ${process.env.CLIENT_URL}/track/${alert._id}`;
      
      try {
        await sendEmergencySMS(contact.phone, message);
        alert.notifiedContacts.push(contact.phone);
      } catch (err) {
        console.error(`Failed to notify ${contact.name}:`, err.message);
      }
    }

    await alert.save();

    // Socket broadcast
    const io = getIO();
    io.emit('alert:new', {
      alertId: alert._id,
      level,
      userId,
      location: alert.location
    });

    res.status(201).json({ success: true, data: alert });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.escalateAlert = async (req, res) => {
  const { id } = req.params;
  const { newLevel, action } = req.body;

  try {
    const alert = await Alert.findById(id);
    if (!alert) return res.status(404).json({ success: false, error: 'Alert not found' });

    alert.level = newLevel;
    alert.escalationHistory.push({ level: newLevel, action, triggeredBy: 'manual' });
    alert.autoEscalateAt = new Date(Date.now() + 5 * 60 * 1000);
    
    await alert.save();

    const io = getIO();
    io.emit('alert:escalated', { alertId: alert._id, newLevel, action });

    res.json({ success: true, data: alert });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.resolveAlert = async (req, res) => {
  const { id } = req.params;

  try {
    const alert = await Alert.findById(id);
    if (!alert) return res.status(404).json({ success: false, error: 'Alert not found' });

    alert.status = 'resolved';
    alert.resolvedAt = Date.now();
    await alert.save();

    const io = getIO();
    io.emit('alert:resolved', { alertId: alert._id });

    res.json({ success: true, data: alert });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getActiveAlert = async (req, res) => {
  try {
    const alert = await Alert.findOne({ userId: req.user._id, status: 'active' });
    res.json({ success: true, data: alert });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
