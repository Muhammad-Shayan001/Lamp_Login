const mongoose = require('mongoose');

const WishSchema = new mongoose.Schema({
  recipientName: String,
  senderName: String,
  wish: String,
  message: String,
  specialMessages: [String],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Wish', WishSchema);
