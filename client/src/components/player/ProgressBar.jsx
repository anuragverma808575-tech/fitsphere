import { useRef } from 'react'
import { usePlayer } from '../../context/PlayerContext'

function formatTime(sec) {
  if (!sec || isNaN(sec)) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

export default function ProgressBar() {
  const { state, seek } = usePlayer()
  const { currentTime, duration } = state
  const barRef = useRef()
  const pct = duration ? (currentTime / duration) * 100 : 0

  const handleClick = (e) => {
    const rect = barRef.current.getBoundingClientRect()
    const ratio = (e.clientX - rect.left) / rect.width
    seek(Math.max(0, Math.min(ratio * duration, duration)))
  }

  return (
    <div className="flex items-center gap-3 w-full">
      <span className="text-xs text-muted tabular-nums w-8 text-right">{formatTime(currentTime)}</span>

      <div
        ref={barRef}
        onClick={handleClick}
        className="group flex-1 h-1 rounded-full bg-white/15 cursor-pointer relative hover:h-1.5 transition-all duration-150"
      >
        <div
          className="h-full rounded-full bg-accent group-hover:bg-accent-light transition-colors relative"
          style={{ width: `${pct}%` }}
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white opacity-0 group-hover:opacity-100 transition-opacity shadow-md" />
        </div>
      </div>

      <span className="text-xs text-muted tabular-nums w-8">{formatTime(duration)}</span>
    </div>
  )
}
