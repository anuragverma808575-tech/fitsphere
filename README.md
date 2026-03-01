# 🎵 Melodix — Full Stack Music Streaming App

A premium Spotify-inspired music streaming web application built with the MERN stack, featuring smooth animations, JWT authentication, and a fully featured music player.

---

## 🚀 Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React + Vite, Tailwind CSS, Framer Motion |
| Backend    | Node.js, Express.js, REST API       |
| Database   | MongoDB, Mongoose                   |
| Auth       | JWT (JSON Web Tokens)               |
| Audio      | HTML5 Audio API                     |

---

## 📁 Project Structure

```
melodix/
├── client/                    # React frontend
│   ├── src/
│   │   ├── animations/        # Framer Motion variants
│   │   ├── components/
│   │   │   ├── layout/        # Sidebar, Navbar, Layout
│   │   │   ├── player/        # MusicPlayer, Controls, Progress, Volume
│   │   │   └── music/         # SongCard, Playlist, AlbumCard
│   │   ├── context/           # PlayerContext, AuthContext
│   │   ├── hooks/             # Custom hooks
│   │   ├── pages/             # Home, Search, Library, Login, Register, Admin
│   │   ├── services/          # Axios API service
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/                    # Express backend
│   ├── config/
│   │   ├── db.js              # MongoDB connection
│   │   └── seed.js            # Database seeder
│   ├── controllers/           # authController, songController, userController
│   ├── middleware/            # JWT auth middleware
│   ├── models/                # User, Song schemas
│   ├── routes/                # auth, songs, user, recent
│   └── server.js
│
├── package.json               # Root with concurrently
└── README.md
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js ≥ 18
- MongoDB running locally (or MongoDB Atlas URI)

### 1. Clone & Install

```bash
git clone <repo-url>
cd melodix

# Install all dependencies
npm install
cd client && npm install && cd ..
cd server && npm install && cd ..
```

### 2. Configure Environment

```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

**server/.env:**
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/melodix
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

**client/.env** (optional, uses proxy by default):
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Seed the Database

```bash
cd server
npm run seed
```

This creates:
- 👤 Admin: `admin@melodix.com` / `admin123`
- 👤 User: `user@melodix.com` / `user123`
- 🎵 8 royalty-free songs

### 4. Run Development Servers

```bash
# From root — runs both simultaneously
npm run dev

# Or individually:
npm run dev:server   # Backend on :5000
npm run dev:client   # Frontend on :5173
```

Open **http://localhost:5173**

---

## 🎨 Features

### User Features
- ✅ Register / Login with JWT
- ✅ Browse all songs
- ✅ Play / Pause / Next / Previous
- ✅ Seekable progress bar
- ✅ Volume control with mute
- ✅ Shuffle & Repeat modes (none / all / one)
- ✅ Like songs (heart toggle)
- ✅ Recently played history
- ✅ Active song highlight with animated equalizer
- ✅ Dynamic color themes from song accent color

### Admin Features
- ✅ Add songs (title, artist, album, audio URL, duration, color)
- ✅ Auto-generated SVG album art
- ✅ Delete songs
- ✅ View play counts

### UI / Animations
- ✅ Dark premium theme
- ✅ Glassmorphism cards
- ✅ Album art rotates while playing
- ✅ Smooth page transitions (Framer Motion)
- ✅ Stagger reveal animations for song lists
- ✅ Hover scale effects
- ✅ Progress bar with glow
- ✅ Mini equalizer bars on active song
- ✅ Dynamic player accent line matching song color

---

## 🔌 API Endpoints

| Method | Route                   | Auth    | Description         |
|--------|-------------------------|---------|---------------------|
| POST   | /api/auth/register      | Public  | Register             |
| POST   | /api/auth/login         | Public  | Login                |
| GET    | /api/auth/me            | User    | Get current user     |
| GET    | /api/songs              | Public  | Get all songs        |
| POST   | /api/songs              | Admin   | Add song             |
| DELETE | /api/songs/:id          | Admin   | Delete song          |
| POST   | /api/songs/:id/play     | User    | Record play + history|
| POST   | /api/songs/:id/like     | User    | Toggle like          |
| GET    | /api/user/profile       | User    | Get profile          |
| GET    | /api/user/recent        | User    | Recently played      |
| GET    | /api/user/liked         | User    | Liked songs          |

---

## 🎵 Music Credits

All audio tracks are royalty-free samples from [SoundHelix](https://www.soundhelix.com/).

---

## 🏗️ Production Build

```bash
# Build frontend
npm run build

# The dist/ folder in client/ can be served statically
# or via Express in production
```

---

## 📝 License

MIT — free for personal and commercial use.
