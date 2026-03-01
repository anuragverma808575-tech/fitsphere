import { motion } from 'framer-motion'
import { usePlayer } from '../../context/PlayerContext'
import { hoverScale } from '../../animations/animations'

export default function AlbumCard({ song, queue }) {
  const { state, playSong } = usePlayer()
  const isActive = state.currentSong?._id === song._id
  const isPlaying = isActive && state.isPlaying

  return (
    <motion.div
      {...hoverScale}
      onClick={() => playSong(song, queue)}
      className="relative cursor-pointer rounded-xl overflow-hidden group"
      style={{ aspectRatio: '1' }}
    >
      <img
        src={song.coverImage}
        alt={song.title}
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4 transition-opacity ${
          isPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      >
        <div className="text-white font-semibold text-sm truncate">{song.title}</div>
        <div className="text-muted text-xs truncate">{song.artist}</div>

        <div
          className="absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center shadow-xl"
          style={{ background: song.color || '#1DB954' }}
        >
          {isPlaying ? (
            <div className="flex items-end gap-0.5 h-4">
              <span className="w-1 bg-black rounded-sm eq-bar-1" />
              <span className="w-1 bg-black rounded-sm eq-bar-2" />
              <span className="w-1 bg-black rounded-sm eq-bar-3" />
            </div>
          ) : (
            <svg viewBox="0 0 24 24" fill="black" width="18" height="18">
              <path d="M8 5v14l11-7z"/>
            </svg>
          )}
        </div>
      </div>

      {/* Active ring */}
      {isActive && (
        <div
          className="absolute inset-0 rounded-xl ring-2 pointer-events-none"
          style={{ ringColor: song.color || '#1DB954', boxShadow: `inset 0 0 0 2px ${song.color || '#1DB954'}` }}
        />
      )}
    </motion.div>
  )
}
