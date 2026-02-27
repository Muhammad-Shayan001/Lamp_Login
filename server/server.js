require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Message = require('./models/Message');
const Wish = require('./models/Wish');
const Wishlist = require('./models/Wishlist');
const Visit = require('./models/Visit');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB Connection Error:', err));

// Routes

// 1. Save User Message
app.post('/api/messages', async (req, res) => {
  try {
    const { text, timestamp } = req.body;
    const newMessage = new Message({ text, timestamp });
    const savedMessage = await newMessage.save();
    res.status(201).json(savedMessage);
  } catch (error) {
    console.error('Error saving message:', error);
    res.status(500).json({ error: 'Failed to save message' });
  }
});

// 2. Save Birthday Wish
app.post('/api/wishes', async (req, res) => {
  try {
    const newWish = new Wish(req.body);
    const savedWish = await newWish.save();
    res.status(201).json(savedWish);
  } catch (error) {
    console.error('Error saving wish:', error);
    res.status(500).json({ error: 'Failed to save wish' });
  }
});

// 2.5 Save User Wishlist
app.post('/api/wishlist', async (req, res) => {
  try {
    const newWishlist = new Wishlist(req.body);
    const savedWishlist = await newWishlist.save();
    res.status(201).json(savedWishlist);
  } catch (error) {
    console.error('Error saving wishlist:', error);
    res.status(500).json({ error: 'Failed to save wishlist' });
  }
});

// 3. Get All Birthday Wishes
app.get('/api/wishes', async (req, res) => {
  try {
    const wishes = await Wish.find().sort({ createdAt: -1 });
    res.json(wishes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch wishes' });
  }
});


// 4. Track Visit (Auto-Increment Users)
app.post('/api/visit', async (req, res) => {
  try {
    const { userAgent, visitorId } = req.body;
    
    if (!visitorId) {
        return res.status(400).json({ error: 'Visitor ID required' });
    }
    
    let visitRecord = await Visit.findOne({ ipHash: visitorId });

    if (visitRecord) {
      // Existing user coming back
      console.log(`🔄 User returned: ${visitRecord.userLabel}`);
      visitRecord.visitCount += 1;
      visitRecord.lastVisit = Date.now();
      await visitRecord.save();
      res.json({ label: visitRecord.userLabel, isNew: false });
    } else {
      // New user
      const count = await Visit.countDocuments({});
      const newUserLabel = `User ${count + 1}`;
      
      console.log(`✨ New user detected: ${newUserLabel}`);

      const newVisit = new Visit({
        userLabel: newUserLabel,
        ipHash: visitorId,
        userAgent: userAgent
      });
      await newVisit.save();
      res.json({ label: newUserLabel, isNew: true });
    }
  } catch (error) {
    console.error('Error tracking visit:', error);
    res.status(500).json({ error: 'Tracking failed' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
