const express = require('express');
const router = express.Router();
const { getRecentlyPlayed } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.get('/', protect, getRecentlyPlayed);

module.exports = router;
