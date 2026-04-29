const mongoose = require('mongoose');

const safetyScoreSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: { type: Date, default: Date.now },
  score: { type: Number, min: 0, max: 100 },
  factors: {
    routineDeviation: Number,
    locationRisk: Number,
    timeRisk: Number,
    recentAlerts: Number
  },
  recommendation: String
}, { timestamps: true });

module.exports = mongoose.model('SafetyScore', safetyScoreSchema);
