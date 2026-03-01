const User = require('../models/User');
const Song = require('../models/Song');

// @desc   Get user profile
// @route  GET /api/user/profile
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('likedSongs')
      .select('-password');

    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Update profile
// @route  PUT /api/user/profile
const updateProfile = async (req, res) => {
  try {
    const { name } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get recently played
// @route  GET /api/user/recent
const getRecentlyPlayed = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate({ path: 'recentlyPlayed.song', model: 'Song' })
      .select('recentlyPlayed');

    const recent = user.recentlyPlayed
      .filter(rp => rp.song)
      .slice(0, 12)
      .map(rp => ({ ...rp.song.toObject(), playedAt: rp.playedAt }));

    res.json({ success: true, recent });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get liked songs
// @route  GET /api/user/liked
const getLikedSongs = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('likedSongs')
      .select('likedSongs');

    res.json({ success: true, songs: user.likedSongs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getProfile, updateProfile, getRecentlyPlayed, getLikedSongs };
