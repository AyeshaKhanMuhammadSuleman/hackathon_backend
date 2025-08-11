const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authmiddleware');
const UserProfile = require('../models/userprofile');  // Your profile schema

// GET /api/profile - get current user's profile
router.get('/', authMiddleware, async (req, res) => {
  try {
    // req.user.userId was set in authMiddleware
    const profile = await UserProfile.findOne({ userId: req.user.userId });
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
