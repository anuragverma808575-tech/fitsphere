import { useState } from 'react'
import { motion } from 'framer-motion'
import { usePlayer } from '../../context/PlayerContext'
import { useAuth } from '../../context/AuthContext'
import PlayerControls from './PlayerControls'
import ProgressBar from './ProgressBar'
import VolumeSlider from './VolumeSlider'
import { playerSlide } from '../../animations/animations'

export default function MusicPlayer() {
  const { state, toggleLike } = usePlayer()
  const { user } = useAuth()
  const { currentSong, isPlaying, likedSongs } = state
  const isLiked = likedSongs.has(currentSong?._id)

  if (!currentSong) return null

  return (
    <motion.div
      {...playerSlide}
      className="fixed bottom-0 left-0 right-0 z-50 h-24 flex items-center px-4 gap-4
                 bg-surface-2/95 backdrop-blur-2xl border-t border-white/5"
      style={{ boxShadow: `0 -8px 40px rgba(0,0,0,0.5), 0 -1px 0 rgba(255,255,255,0.05)` }}
    >
      {/* Dynamic color accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px transition-all duration-1000"
        style={{ background: `linear-gradient(90deg, transparent, ${currentSong.color || '#1DB954'}, transparent)` }}
      />

      {/* Left — Song Info */}
      <div className="flex items-center gap-3 w-72 min-w-0">
        {/* Album art */}
        <div className="relative w-14 h-14 flex-shrink-0">
          <img
            src={currentSong.coverImage}
            alt={currentSong.title}
            className="w-full h-full rounded-lg object-cover shadow-lg"
            style={{
              animation: isPlaying ? 'albumSpin 20s linear infinite' : 'none',
              boxShadow: `0 0 20px ${currentSong.color || '#1DB954'}50`,
            }}
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-sm font-semibold text-white truncate">{currentSong.title}</div>
          <div className="text-xs text-muted truncate mt-0.5">{currentSong.artist}</div>
        </div>

        {user && (
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => toggleLike(currentSong._id)}
            className={`flex-shrink-0 transition-colors ${isLiked ? 'text-accent' : 'text-muted hover:text-white'}`}
          >
            <svg viewBox="0 0 24 24" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" width="18" height="18">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </motion.button>
        )}
      </div>

      {/* Center — Controls + Progress */}
      <div className="flex flex-col items-center gap-2 flex-1 max-w-xl">
        <PlayerControls />
        <ProgressBar />
      </div>

      {/* Right — Volume */}
      <div className="flex items-center justify-end w-56 gap-3">
        {/* Queue icon */}
        <button className="text-muted hover:text-white transition-colors" title="Queue">
          <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
            <path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z"/>
          </svg>
        </button>
        <VolumeSlider />
      </div>
    </motion.div>
  )
}
