const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  level: { type: Number, enum: [1, 2, 3], required: true },
  triggerType: {
    type: String,
    enum: ['voice', 'motion', 'manual', 'wearable',
           'ai_behavior', 'checkin_missed', 'shadow_detection']
  },
  location: {
    lat: Number, 
    lng: Number, 
    address: String,
    type: { type: String, default: 'Point' },
    coordinates: {
      type: [Number], // [lng, lat] for geospatial queries
      index: '2dsphere'
    }
  },
  audioUrl: String,
  videoUrl: String,
  status: { type: String, enum: ['active','resolved','false_alarm'], default: 'active' },
  notifiedContacts: [String],
  nearbyUsersAlerted: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  escalationHistory: [{
    level: Number,
    timestamp: { type: Date, default: Date.now },
    action: String,
    triggeredBy: String
  }],
  resolvedAt: Date,
  autoEscalateAt: Date
}, { timestamps: true });

// Ensure geospatial index
alertSchema.index({ "location.coordinates": "2dsphere" });

module.exports = mongoose.model('Alert', alertSchema);
