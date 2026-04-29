const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  trustedContacts: [{
    name: String,
    phone: String,
    email: String,
    notifyOnLevel: { type: Number, default: 1 }
  }],
  homeLocation: {
    lat: Number,
    lng: Number,
    address: String
  },
  routinePatterns: [{
    dayOfWeek: Number,
    expectedLocation: { lat: Number, lng: Number },
    expectedTime: String,
    radiusMeters: { type: Number, default: 500 }
  }],
  safetyScore: { type: Number, default: 75 },
  wearableDeviceId: String,
  isVerifiedCommunityMember: { type: Boolean, default: false },
  refreshToken: String,
  demoMode: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
