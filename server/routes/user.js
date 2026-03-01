const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, getRecentlyPlayed, getLikedSongs } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.get('/recent', protect, getRecentlyPlayed);
router.get('/liked', protect, getLikedSongs);

module.exports = router;
