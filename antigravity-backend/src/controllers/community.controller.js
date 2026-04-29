const CommunityReport = require('../models/CommunityReport');
const User = require('../models/User');
const { getIO } = require('../config/socket');

exports.getNearbyMembers = async (req, res) => {
  const { lat, lng, radiusKm = 5 } = req.query;

  try {
    // In a real app, we'd query users with active locations
    // For demo, we simulate finding 5 nearby verified members
    const members = await User.find({ isVerifiedCommunityMember: true }).limit(5);
    
    res.json({ 
      success: true, 
      count: members.length,
      data: members.map(m => ({
        id: m._id,
        lat: parseFloat(lat) + (Math.random() - 0.5) * 0.01,
        lng: parseFloat(lng) + (Math.random() - 0.5) * 0.01,
        isVerified: m.isVerifiedCommunityMember
      }))
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.reportArea = async (req, res) => {
  const { location, type, description } = req.body;

  try {
    const report = await CommunityReport.create({
      reporterId: req.user._id,
      location: {
        type: 'Point',
        coordinates: [location.lng, location.lat],
        address: location.address
      },
      type,
      description
    });

    // Broadcast to nearby users via socket
    const io = getIO();
    io.emit('community:new_report', {
      type,
      location: report.location,
      description
    });

    res.status(201).json({ success: true, data: report });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getHeatmap = async (req, res) => {
  try {
    const reports = await CommunityReport.find();
    res.json({ success: true, data: reports });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
