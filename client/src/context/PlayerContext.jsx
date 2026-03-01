import { createContext, useContext, useReducer, useEffect, useRef, useCallback } from 'react'
import { songService } from '../services/api'

const PlayerContext = createContext(null)

const initialState = {
  currentSong: null,
  queue:       [],
  isPlaying:   false,
  currentTime: 0,
  duration:    0,
  volume:      0.8,
  isMuted:     false,
  isShuffle:   false,
  isRepeat:    false,   // 'none' | 'one' | 'all'
  repeatMode:  'none',
  likedSongs:  new Set(),
}

function reducer(state, action) {
  switch (action.type) {
    case 'PLAY_SONG':
      return { ...state, currentSong: action.payload, isPlaying: true, currentTime: 0 }
    case 'SET_QUEUE':
      return { ...state, queue: action.payload }
    case 'TOGGLE_PLAY':
      return { ...state, isPlaying: !state.isPlaying }
    case 'SET_PLAYING':
      return { ...state, isPlaying: action.payload }
    case 'SET_TIME':
      return { ...state, currentTime: action.payload }
    case 'SET_DURATION':
      return { ...state, duration: action.payload }
    case 'SET_VOLUME':
      return { ...state, volume: action.payload, isMuted: action.payload === 0 }
    case 'TOGGLE_MUTE':
      return { ...state, isMuted: !state.isMuted }
    case 'TOGGLE_SHUFFLE':
      return { ...state, isShuffle: !state.isShuffle }
    case 'CYCLE_REPEAT': {
      const modes = ['none', 'all', 'one']
      const curr = modes.indexOf(state.repeatMode)
      const next = modes[(curr + 1) % modes.length]
      return { ...state, repeatMode: next }
    }
    case 'NEXT_SONG': {
      if (!state.queue.length) return state
      const idx = state.queue.findIndex(s => s._id === state.currentSong?._id)
      let next
      if (state.isShuffle) {
        next = state.queue[Math.floor(Math.random() * state.queue.length)]
      } else {
        next = state.queue[(idx + 1) % state.queue.length]
      }
      return { ...state, currentSong: next, isPlaying: true, currentTime: 0 }
    }
    case 'PREV_SONG': {
      if (!state.queue.length) return state
      // If > 3 seconds in, restart current song
      if (state.currentTime > 3) return { ...state, currentTime: 0 }
      const idx = state.queue.findIndex(s => s._id === state.currentSong?._id)
      const prev = state.queue[(idx - 1 + state.queue.length) % state.queue.length]
      return { ...state, currentSong: prev, isPlaying: true, currentTime: 0 }
    }
    case 'TOGGLE_LIKE': {
      const liked = new Set(state.likedSongs)
      if (liked.has(action.payload)) liked.delete(action.payload)
      else liked.add(action.payload)
      return { ...state, likedSongs: liked }
    }
    case 'SET_LIKED':
      return { ...state, likedSongs: new Set(action.payload) }
    default:
      return state
  }
}

export function PlayerProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  const audioRef = useRef(new Audio())
  const prevSongId = useRef(null)

  // Change song source
  useEffect(() => {
    const audio = audioRef.current
    if (!state.currentSong) return
    if (prevSongId.current !== state.currentSong._id) {
      audio.src = state.currentSong.audioUrl
      audio.load()
      prevSongId.current = state.currentSong._id
    }
    if (state.isPlaying) {
      audio.play().catch(() => dispatch({ type: 'SET_PLAYING', payload: false }))
    } else {
      audio.pause()
    }
  }, [state.currentSong])

  // Play/pause
  useEffect(() => {
    const audio = audioRef.current
    if (!state.currentSong) return
    if (state.isPlaying) {
      audio.play().catch(() => dispatch({ type: 'SET_PLAYING', payload: false }))
    } else {
      audio.pause()
    }
  }, [state.isPlaying])

  // Volume / mute
  useEffect(() => {
    audioRef.current.volume = state.isMuted ? 0 : state.volume
  }, [state.volume, state.isMuted])

  // Seek sync
  useEffect(() => {
    if (Math.abs(audioRef.current.currentTime - state.currentTime) > 1.5) {
      audioRef.current.currentTime = state.currentTime
    }
  }, [state.currentTime])

  // Audio event listeners
  useEffect(() => {
    const audio = audioRef.current

    const onTimeUpdate = () => dispatch({ type: 'SET_TIME', payload: audio.currentTime })
    const onDurationChange = () => dispatch({ type: 'SET_DURATION', payload: audio.duration || 0 })
    const onEnded = () => {
      if (state.repeatMode === 'one') {
        audio.currentTime = 0
        audio.play().catch(() => {})
      } else if (state.repeatMode === 'all' || state.isShuffle) {
        dispatch({ type: 'NEXT_SONG' })
      } else {
        // Move to next, stop if last
        const idx = state.queue.findIndex(s => s._id === state.currentSong?._id)
        if (idx < state.queue.length - 1) {
          dispatch({ type: 'NEXT_SONG' })
        } else {
          dispatch({ type: 'SET_PLAYING', payload: false })
        }
      }
    }

    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('durationchange', onDurationChange)
    audio.addEventListener('ended', onEnded)
    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('durationchange', onDurationChange)
      audio.removeEventListener('ended', onEnded)
    }
  }, [state.repeatMode, state.isShuffle, state.queue, state.currentSong])

  const playSong = useCallback((song, queue = null) => {
    if (queue) dispatch({ type: 'SET_QUEUE', payload: queue })
    dispatch({ type: 'PLAY_SONG', payload: song })
    // Record play
    if (song._id) {
      songService.recordPlay(song._id).catch(() => {})
    }
  }, [])

  const seek = useCallback((time) => {
    audioRef.current.currentTime = time
    dispatch({ type: 'SET_TIME', payload: time })
  }, [])

  const toggleLike = useCallback(async (songId) => {
    dispatch({ type: 'TOGGLE_LIKE', payload: songId })
    try { await songService.toggleLike(songId) } catch {}
  }, [])

  return (
    <PlayerContext.Provider value={{
      state, dispatch, audioRef, playSong, seek, toggleLike
    }}>
      {children}
    </PlayerContext.Provider>
  )
}

export const usePlayer = () => {
  const ctx = useContext(PlayerContext)
  if (!ctx) throw new Error('usePlayer must be inside PlayerProvider')
  return ctx
}
