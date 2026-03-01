import { motion, AnimatePresence } from 'framer-motion'
import { usePlayer } from '../../context/PlayerContext'
import { useAuth } from '../../context/AuthContext'
import { listItemVariants, staggerContainer } from '../../animations/animations'

function formatTime(sec) {
  if (!sec || isNaN(sec)) return '-'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

function MiniEQ({ color }) {
  return (
    <div className="flex items-end gap-px h-4">
      <span className="w-1 rounded-sm eq-bar-1" style={{ background: color || '#1DB954' }} />
      <span className="w-1 rounded-sm eq-bar-2" style={{ background: color || '#1DB954' }} />
      <span className="w-1 rounded-sm eq-bar-3" style={{ background: color || '#1DB954' }} />
    </div>
  )
}

export default function Playlist({ songs, showHeader = true }) {
  const { state, playSong, toggleLike } = usePlayer()
  const { user } = useAuth()

  return (
    <div className="w-full">
      {showHeader && (
        <div className="grid grid-cols-[2rem_3fr_2fr_1fr] gap-4 px-4 pb-2 border-b border-white/5 text-xs font-medium text-muted uppercase tracking-wider">
          <span>#</span>
          <span>Title</span>
          <span>Album</span>
          <span className="text-right">
            <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" className="ml-auto">
              <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm4.24 16L12 15.45 7.77 18l1.12-4.81-3.73-3.23 4.92-.42L12 5l1.92 4.53 4.92.42-3.73 3.23L16.23 18z"/>
            </svg>
          </span>
        </div>
      )}

      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="mt-2"
      >
        <AnimatePresence>
          {songs.map((song, i) => {
            const isActive = state.currentSong?._id === song._id
            const isPlaying = isActive && state.isPlaying
            const isLiked = state.likedSongs.has(song._id)

            return (
              <motion.div
                key={song._id}
                variants={listItemVariants}
                layout
                onClick={() => playSong(song, songs)}
                className={`group grid grid-cols-[2rem_3fr_2fr_1fr] gap-4 px-4 py-3 rounded-lg cursor-pointer transition-colors duration-150 items-center ${
                  isActive ? 'bg-white/5' : 'hover:bg-white/5'
                }`}
              >
                {/* Index / Equalizer */}
                <div className="text-sm text-muted flex items-center">
                  {isPlaying ? (
                    <MiniEQ color={song.color} />
                  ) : (
                    <>
                      <span className="group-hover:hidden">{i + 1}</span>
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" className="hidden group-hover:block text-white">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </>
                  )}
                </div>

                {/* Title + Cover */}
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded flex-shrink-0 overflow-hidden">
                    <img src={song.coverImage} alt={song.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <div className={`text-sm font-semibold truncate ${isActive ? 'text-accent' : 'text-white'}`}>
                      {song.title}
                    </div>
                    <div className="text-xs text-muted truncate">{song.artist}</div>
                  </div>
                </div>

                {/* Album */}
                <div className="text-sm text-muted truncate">{song.album || '-'}</div>

                {/* Duration + Like */}
                <div className="flex items-center justify-end gap-3">
                  {user && (
                    <button
                      onClick={e => { e.stopPropagation(); toggleLike(song._id) }}
                      className={`opacity-0 group-hover:opacity-100 transition-all ${
                        isLiked ? 'opacity-100 text-accent' : 'text-muted hover:text-white'
                      }`}
                    >
                      <svg viewBox="0 0 24 24" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" width="16" height="16">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                      </svg>
                    </button>
                  )}
                  <span className="text-sm text-muted tabular-nums">{formatTime(song.duration)}</span>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
