import { motion } from 'framer-motion'
import { usePlayer } from '../../context/PlayerContext'
import { buttonPress } from '../../animations/animations'

const Btn = ({ children, onClick, active, large, title }) => (
  <motion.button
    {...buttonPress}
    onClick={onClick}
    title={title}
    className={`flex items-center justify-center transition-colors ${
      large
        ? 'w-11 h-11 rounded-full bg-white text-black hover:scale-105 hover:bg-gray-100 shadow-lg'
        : `text-muted hover:text-white ${active ? '!text-accent' : ''}`
    }`}
  >
    {children}
  </motion.button>
)

export default function PlayerControls() {
  const { state, dispatch } = usePlayer()
  const { isPlaying, isShuffle, repeatMode } = state

  return (
    <div className="flex items-center gap-5">
      {/* Shuffle */}
      <Btn
        onClick={() => dispatch({ type: 'TOGGLE_SHUFFLE' })}
        active={isShuffle}
        title="Shuffle"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
          <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/>
        </svg>
        {isShuffle && <span className="absolute -bottom-1 w-1 h-1 rounded-full bg-accent" />}
      </Btn>

      {/* Previous */}
      <Btn onClick={() => dispatch({ type: 'PREV_SONG' })} title="Previous">
        <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
          <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
        </svg>
      </Btn>

      {/* Play/Pause */}
      <Btn onClick={() => dispatch({ type: 'TOGGLE_PLAY' })} large title={isPlaying ? 'Pause' : 'Play'}>
        {isPlaying ? (
          <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
            <path d="M8 5v14l11-7z"/>
          </svg>
        )}
      </Btn>

      {/* Next */}
      <Btn onClick={() => dispatch({ type: 'NEXT_SONG' })} title="Next">
        <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
          <path d="M6 18l8.5-6L6 6v12zm2-8.14L11.03 12 8 14.14V9.86zM16 6h2v12h-2z"/>
        </svg>
      </Btn>

      {/* Repeat */}
      <Btn
        onClick={() => dispatch({ type: 'CYCLE_REPEAT' })}
        active={repeatMode !== 'none'}
        title={`Repeat: ${repeatMode}`}
      >
        <div className="relative">
          {repeatMode === 'one' ? (
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4zm-4-2V9h-1l-2 1v1h1.5v4H13z"/>
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/>
            </svg>
          )}
        </div>
      </Btn>
    </div>
  )
}
