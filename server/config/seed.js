const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
dotenv.config();

const User = require('../models/User');
const Song = require('../models/Song');

const connectDB = require('./db');

// Generates a unique SVG album cover as data URI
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
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400"><rect width="400" height="400" fill="${bg}"/>${shapes[idx]}<text x="200" y="390" text-anchor="middle" font-family="sans-serif" font-size="11" fill="${color}" opacity=".35" letter-spacing="3">${title.toUpperCase()}</text></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

const songs = [
  { id: 1, title: 'Chill Lofi Beats', artist: 'Lo-Fi Dreams', album: 'Late Night Sessions', duration: 137, color: '#1DB954', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Summer Breeze', artist: 'The Coastal Band', album: 'Ocean Waves', duration: 214, color: '#E91E63', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'Midnight Jazz', artist: 'Blue Note Quartet', album: 'After Hours', duration: 189, color: '#9C27B0', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { id: 4, title: 'Electric Dreams', artist: 'Synth Wave', album: 'Neon Nights', duration: 202, color: '#FF5722', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
  { id: 5, title: 'Acoustic Morning', artist: 'Folk Tales', album: 'Sunrise Stories', duration: 178, color: '#FF9800', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
  { id: 6, title: 'Deep Space', artist: 'Cosmos Audio', album: 'Interstellar', duration: 245, color: '#00BCD4', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3' },
  { id: 7, title: 'Urban Pulse', artist: 'City Vibes', album: 'Metropolitan', duration: 195, color: '#4CAF50', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3' },
  { id: 8, title: 'Rainy Day', artist: 'Melancholy Sounds', album: 'Grey Skies', duration: 167, color: '#607D8B', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
];

const seedDB = async () => {
  await connectDB();
  try {
    // Clear existing data
    await User.deleteMany({});
    await Song.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 12);
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@melodix.com',
      password: hashedPassword,
      role: 'admin',
    });
    console.log('👤 Admin user created: admin@melodix.com / admin123');

    // Create regular user
    const userPassword = await bcrypt.hash('user123', 12);
    await User.create({
      name: 'Demo User',
      email: 'user@melodix.com',
      password: userPassword,
      role: 'user',
    });
    console.log('👤 Demo user created: user@melodix.com / user123');

    // Seed songs
    const songsWithCovers = songs.map(s => ({
      title: s.title,
      artist: s.artist,
      album: s.album,
      audioUrl: s.audioUrl,
      coverImage: generateAlbumSVG(s.id, s.color, s.title),
      duration: s.duration,
      color: s.color,
      addedBy: admin._id,
    }));

    await Song.insertMany(songsWithCovers);
    console.log(`🎵 ${songs.length} songs seeded successfully`);
    console.log('\n✅ Database seeded! Run: npm run dev');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err);
    process.exit(1);
  }
};

seedDB();
