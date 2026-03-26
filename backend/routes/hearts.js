const express = require('express');
const router = express.Router();
const Heart = require('../models/Heart');
const User = require('../models/User');
const { authenticate } = require('../middleware/auth');
const { sendNotification } = require('../services/notification');

// Send heart to partner
router.post('/send', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user.partnerId) {
      return res.status(400).json({ error: 'No partner connected' });
    }

    const heart = new Heart({
      senderId: req.userId,
      receiverId: user.partnerId,
      message: req.body.message || 'Sending you love ❤️'
    });

    await heart.save();

    // Send push notification to partner
    const partner = await User.findById(user.partnerId);
    if (partner.fcmToken) {
      await sendNotification(partner.fcmToken, 'Heart from your love! ❤️', 'They\'re thinking of you');
    }

    res.status(201).json({ success: true, heart });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get received hearts
router.get('/received', authenticate, async (req, res) => {
  try {
    const hearts = await Heart.find({ receiverId: req.userId })
      .populate('senderId', 'username')
      .sort({ createdAt: -1 });
    res.json({ hearts });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get sent hearts
router.get('/sent', authenticate, async (req, res) => {
  try {
    const hearts = await Heart.find({ senderId: req.userId })
      .populate('receiverId', 'username')
      .sort({ createdAt: -1 });
    res.json({ hearts });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mark heart as read
router.patch('/:heartId/read', authenticate, async (req, res) => {
  try {
    const heart = await Heart.findByIdAndUpdate(
      req.params.heartId,
      { read: true },
      { new: true }
    );
    res.json({ success: true, heart });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
