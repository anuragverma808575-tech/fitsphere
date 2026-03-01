import { motion } from 'framer-motion'
import { usePlayer } from '../../context/PlayerContext'
import { hoverScale } from '../../animations/animations'

export default function SongCard({ song, queue, showAlbum = true }) {
  const { state, playSong } = usePlayer()
  const isActive = state.currentSong?._id === song._id
  const isPlaying = isActive && state.isPlaying

  return (
    <motion.div
      {...hoverScale}
      onClick={() => playSong(song, queue)}
      className={`group relative p-4 rounded-xl cursor-pointer transition-colors duration-200 ${
        isActive ? 'bg-surface-3' : 'bg-surface-2 hover:bg-surface-3'
      }`}
    >
      {/* Glow on active */}
      {isActive && (
        <div
          className="absolute inset-0 rounded-xl opacity-20 pointer-events-none"
          style={{ background: `radial-gradient(circle at 50% 0%, ${song.color || '#1DB954'}, transparent 70%)` }}
        />
      )}

      {/* Cover */}
      <div className="relative mb-3 aspect-square rounded-lg overflow-hidden shadow-xl">
        <img
          src={song.coverImage}
          alt={song.title}
          className="w-full h-full object-cover"
        />

        {/* Play overlay */}
        <div
          className={`absolute inset-0 flex items-center justify-center bg-black/40 transition-opacity duration-200 ${
            isPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          }`}
        >
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center shadow-xl"
            style={{ background: song.color || '#1DB954' }}
          >
            {isPlaying ? (
              <div className="flex items-end gap-0.5 h-5">
                <span className="w-1 bg-black rounded-full eq-bar-1" />
                <span className="w-1 bg-black rounded-full eq-bar-2" />
                <span className="w-1 bg-black rounded-full eq-bar-3" />
              </div>
            ) : (
              <svg viewBox="0 0 24 24" fill="black" width="22" height="22">
                <path d="M8 5v14l11-7z"/>
              </svg>
            )}
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="text-sm font-semibold text-white truncate">{song.title}</div>
      {showAlbum && (
        <div className="text-xs text-muted truncate mt-0.5">{song.artist}</div>
      )}
    </motion.div>
  )
}
