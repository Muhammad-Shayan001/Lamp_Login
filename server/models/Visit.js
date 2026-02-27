const mongoose = require('mongoose');

const VisitSchema = new mongoose.Schema({
  userLabel: String,         // e.g. "User 1", "User 2"
  visitCount: {
    type: Number,
    default: 1
  },
  firstVisit: {
    type: Date,
    default: Date.now
  },
  lastVisit: {
    type: Date,
    default: Date.now
  },
  userAgent: String,
  ipHash: String // Basic privacy-friendly fingerprint
});

module.exports = mongoose.model('Visit', VisitSchema);
