import { useState, useEffect } from 'react'
import { songService, userService } from '../services/api'

export function useSongs(params) {
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    songService.getAll(params)
      .then(({ data }) => { setSongs(data.songs); setLoading(false) })
      .catch(err => { setError(err.message); setLoading(false) })
  }, [JSON.stringify(params)])

  return { songs, loading, error, setSongs }
}

export function useRecentlyPlayed() {
  const [recent, setRecent] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    userService.getRecent()
      .then(({ data }) => { setRecent(data.recent); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  return { recent, loading }
}

export function useLikedSongs() {
  const [liked, setLiked] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    userService.getLiked()
      .then(({ data }) => { setLiked(data.songs); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  return { liked, loading }
}
