const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { authenticate } = require('../middleware/auth');

// Update FCM token
router.post('/fcm-token', authenticate, async (req, res) => {
  try {
    const { fcmToken } = req.body;
    const user = await User.findByIdAndUpdate(
      req.userId,
      { fcmToken },
      { new: true }
    );
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Connect to partner (by email or username)
router.post('/connect-partner', authenticate, async (req, res) => {
  try {
    const { partnerEmail } = req.body;

    const partner = await User.findOne({ email: partnerEmail });
    if (!partner) {
      return res.status(404).json({ error: 'Partner not found' });
    }

    if (partner._id.equals(req.userId)) {
      return res.status(400).json({ error: 'Cannot connect to yourself' });
    }

    // Update both users
    await User.findByIdAndUpdate(req.userId, { partnerId: partner._id });
    await User.findByIdAndUpdate(partner._id, { partnerId: req.userId });

    res.json({ success: true, message: 'Connected to partner' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Generate pairing code
router.post('/generate-pairing-code', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    
    // Generate random 6-character code
    const pairingCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    
    user.pairingCode = pairingCode;
    await user.save();
    
    res.json({ 
      success: true, 
      pairingCode,
      message: 'Share this code with your partner'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Connect using pairing code
router.post('/connect-pairing-code', authenticate, async (req, res) => {
  try {
    const { pairingCode } = req.body;
    
    if (!pairingCode) {
      return res.status(400).json({ error: 'Pairing code required' });
    }

    const partner = await User.findOne({ pairingCode });
    if (!partner) {
      return res.status(404).json({ error: 'Invalid pairing code' });
    }

    if (partner._id.equals(req.userId)) {
      return res.status(400).json({ error: 'Cannot pair with yourself' });
    }

    // Update both users
    await User.findByIdAndUpdate(req.userId, { partnerId: partner._id, pairingCode: null });
    await User.findByIdAndUpdate(partner._id, { partnerId: req.userId, pairingCode: null });

    res.json({ 
      success: true, 
      message: 'Successfully paired!',
      partner: {
        id: partner._id,
        username: partner.username,
        email: partner.email
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get partner info
router.get('/partner', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate('partnerId', 'username email');
    if (!user || !user.partnerId) {
      return res.status(404).json({ error: 'No partner connected' });
    }
    res.json({ partner: user.partnerId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user profile
router.get('/profile', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password').populate('partnerId', 'username email');
    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
