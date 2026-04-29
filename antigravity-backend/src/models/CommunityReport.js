const mongoose = require('mongoose');

const communityReportSchema = new mongoose.Schema({
  reporterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  location: {
    type: { type: String, default: 'Point' },
    coordinates: {
      type: [Number], // [lng, lat]
      required: true
    },
    address: String
  },
  type: {
    type: String,
    enum: ['unsafe_area','harassment','well_lit','safe_zone','crowd_alert'],
    required: true
  },
  description: String,
  upvotes: { type: Number, default: 0 },
  verifiedByAdmin: { type: Boolean, default: false }
}, { timestamps: true });

communityReportSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('CommunityReport', communityReportSchema);
