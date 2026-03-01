const Song = require('../models/Song');
const User = require('../models/User');

function generateAlbumSVG(id, color, title) {
  const shapes = [
    `<circle cx="200" cy="200" r="180" fill="${color}22"/><circle cx="200" cy="200" r="130" fill="${color}44"/><circle cx="200" cy="200" r="80" fill="${color}88"/><circle cx="200" cy="200" r="40" fill="${color}"/>`,
    `<path d="M0 150 Q200 50 400 150 L400 400 L0 400Z" fill="${color}55"/><path d="M0 220 Q200 120 400 220 L400 400 L0 400Z" fill="${color}88"/><circle cx="200" cy="120" r="60" fill="${color}"/>`,
    `<polygon points="200,20 380,340 20,340" fill="${color}44"/><polygon points="200,70 320,300 80,300" fill="${color}88"/><polygon points="200,120 260,220 140,220" fill="${color}"/>`,
    `<rect x="20" y="80" width="50" height="240" rx="8" fill="${color}dd"/><rect x="90" y="40" width="50" height="320" rx="8" fill="${color}99"/><rect x="160" y="100" width="50" height="200" rx="8" fill="${color}"/><rect x="230" y="20" width="50" height="360" rx="8" fill="${color}77"/><rect x="300" y="60" width="50" height="280" rx="8" fill="${color}bb"/>`,
    `<circle cx="80" cy="80" r="50" fill="${color}cc"/><circle cx="320" cy="80" r="30" fill="${color}88"/><circle cx="200" cy="200" r="80" fill="${color}"/><circle cx="80" cy="320" r="25" fill="${color}66"/><circle cx="320" cy="320" r="60" fill="${color}aa"/>`,
    `<rect x="20" y="20" width="100" height="100" rx="15" fill="${color}"/><rect x="150" y="20" width="100" height="100" rx="15" fill="${color}88"/><rect x="280" y="20" width="100" height="100" rx="15" fill="${color}55"/><rect x="20" y="150" width="100" height="100" rx="15" fill="${color}66"/><rect x="150" y="150" width="100" height="100" rx="15" fill="${color}"/><rect x="280" y="150" width="100" height="100" rx="15" fill="${color}99"/><rect x="20" y="280" width="100" height="100" rx="15" fill="${color}44"/><rect x="150" y="280" width="100" height="100" rx="15" fill="${color}bb"/><rect x="280" y="280" width="100" height="100" rx="15" fill="${color}"/>`,
  ];
  const bgs = ['#0d0d0d','#0a0f1a','#0f0a1a','#1a0a00','#001a1a','#0a0a14'];
  const idx = (id - 1) % shapes.length;
  const bg = bgs[idx % bgs.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400"><rect width="400" height="400" fill="${bg}"/>${shapes[idx]}<text x="200" y="390" text-anchor="middle" font-family="sans-serif" font-size="11" fill="${color}" opacity=".35" letter-spacing="3">${title.toUpperCase().slice(0,20)}</text></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

// @desc   Get all songs
// @route  GET /api/songs
const getSongs = async (req, res) => {
  try {
    const { search, limit = 50, page = 1 } = req.query;
    const query = {};

    if (search) {
      query.$text = { $search: search };
    }

    const songs = await Song.find(query)
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit))
      .sort({ createdAt: -1 });

    const total = await Song.countDocuments(query);

    res.json({ success: true, total, songs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get single song
// @route  GET /api/songs/:id
const getSong = async (req, res) => {
  try {
    const song = await Song.findById(req.params.id);
    if (!song) return res.status(404).json({ success: false, message: 'Song not found' });
    res.json({ success: true, song });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Add new song (admin)
// @route  POST /api/songs
const addSong = async (req, res) => {
  try {
    const { title, artist, album, audioUrl, duration, color, genre } = req.body;

    if (!title || !artist || !audioUrl) {
      return res.status(400).json({ success: false, message: 'Title, artist, and audio URL are required' });
    }

    // Count existing songs to generate unique ID for SVG
    const count = await Song.countDocuments();
    const accentColor = color || '#1DB954';

    const song = await Song.create({
      title,
      artist,
      album: album || 'Single',
      audioUrl,
      coverImage: generateAlbumSVG(count + 1, accentColor, title),
      duration: duration || 0,
      color: accentColor,
      genre: genre || 'Unknown',
      addedBy: req.user._id,
    });

    res.status(201).json({ success: true, song });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Delete song (admin)
// @route  DELETE /api/songs/:id
const deleteSong = async (req, res) => {
  try {
    const song = await Song.findByIdAndDelete(req.params.id);
    if (!song) return res.status(404).json({ success: false, message: 'Song not found' });
    res.json({ success: true, message: 'Song deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Record play & increment count
// @route  POST /api/songs/:id/play
const recordPlay = async (req, res) => {
  try {
    await Song.findByIdAndUpdate(req.params.id, { $inc: { plays: 1 } });

    if (req.user) {
      const user = await User.findById(req.user._id);
      // Keep only last 20 recently played, deduplicated
      user.recentlyPlayed = user.recentlyPlayed.filter(
        rp => rp.song.toString() !== req.params.id
      );
      user.recentlyPlayed.unshift({ song: req.params.id, playedAt: new Date() });
      if (user.recentlyPlayed.length > 20) user.recentlyPlayed = user.recentlyPlayed.slice(0, 20);
      await user.save();
    }

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Like/Unlike song
// @route  POST /api/songs/:id/like
const toggleLike = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const songId = req.params.id;
    const isLiked = user.likedSongs.includes(songId);

    if (isLiked) {
      user.likedSongs = user.likedSongs.filter(id => id.toString() !== songId);
    } else {
      user.likedSongs.push(songId);
    }
    await user.save();

    res.json({ success: true, liked: !isLiked });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getSongs, getSong, addSong, deleteSong, recordPlay, toggleLike };
