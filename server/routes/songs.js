const express = require('express');
const router = express.Router();
const {
  getSongs,
  getSong,
  addSong,
  deleteSong,
  recordPlay,
  toggleLike,
} = require('../controllers/songController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', getSongs);
router.get('/:id', getSong);
router.post('/', protect, adminOnly, addSong);
router.delete('/:id', protect, adminOnly, deleteSong);
router.post('/:id/play', protect, recordPlay);
router.post('/:id/like', protect, toggleLike);

module.exports = router;
