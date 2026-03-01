const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Song title is required'],
    trim: true,
  },
  artist: {
    type: String,
    required: [true, 'Artist name is required'],
    trim: true,
  },
  album: {
    type: String,
    default: 'Single',
    trim: true,
  },
  audioUrl: {
    type: String,
    required: [true, 'Audio URL is required'],
  },
  coverImage: {
    type: String,
    default: '',
  },
  duration: {
    type: Number,
    default: 0,
  },
  color: {
    type: String,
    default: '#1DB954',
  },
  genre: {
    type: String,
    default: 'Unknown',
  },
  plays: {
    type: Number,
    default: 0,
  },
  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
}, {
  timestamps: true,
});

songSchema.index({ title: 'text', artist: 'text', album: 'text' });

module.exports = mongoose.model('Song', songSchema);
