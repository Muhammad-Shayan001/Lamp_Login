const mongoose = require('mongoose');

const WishlistSchema = new mongoose.Schema({
  selectedWishes: [String],
  customWish: String,
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Wishlist', WishlistSchema);
