import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { songService } from '../services/api'
import SongCard from '../components/music/SongCard'
import Playlist from '../components/music/Playlist'
import { pageVariants, staggerContainer, cardVariants } from '../animations/animations'

export default function Search() {
  const [query, setQuery] = useState('')
  const [songs, setSongs] = useState([])
  const [all, setAll] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    songService.getAll({ limit: 50 }).then(({ data }) => setAll(data.songs))
  }, [])

  useEffect(() => {
    if (!query.trim()) { setSongs([]); return }
    setLoading(true)
    const t = setTimeout(async () => {
      try {
        const { data } = await songService.getAll({ search: query })
        setSongs(data.songs)
      } catch {}
      finally { setLoading(false) }
    }, 300)
    return () => clearTimeout(t)
  }, [query])

  const genres = ['Lofi', 'Jazz', 'Electronic', 'Acoustic', 'Ambient', 'Pop', 'Hip-Hop', 'Classical']
  const colors  = ['#1DB954','#E91E63','#9C27B0','#FF5722','#FF9800','#00BCD4','#4CAF50','#607D8B']

  return (
    <motion.div {...pageVariants} className="min-h-full pb-32 px-6 pt-6">
      <h1 className="font-display text-3xl font-bold text-white mb-6">Search</h1>

      {/* Search box */}
      <div className="relative mb-8 max-w-md">
        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"
          className="absolute left-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
        >
          <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
        </svg>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="What do you want to listen to?"
          className="w-full bg-surface-3 text-white placeholder-muted pl-11 pr-4 py-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-accent/40 transition-all"
          autoFocus
        />
      </div>

      {/* Results */}
      {query.trim() ? (
        <div>
          <h2 className="font-display text-xl font-bold text-white mb-4">
            {loading ? 'Searching...' : `${songs.length} results`}
          </h2>
          {!loading && songs.length > 0 && <Playlist songs={songs} />}
          {!loading && songs.length === 0 && (
            <p className="text-muted">No results for "{query}"</p>
          )}
        </div>
      ) : (
        <>
          {/* Browse genres */}
          <h2 className="font-display text-xl font-bold text-white mb-4">Browse by genre</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
            {genres.map((g, i) => (
              <motion.div
                key={g}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="h-24 rounded-xl flex items-end p-4 cursor-pointer hover:scale-105 transition-transform overflow-hidden relative"
                style={{ background: `linear-gradient(135deg, ${colors[i]}cc, ${colors[i]}44)` }}
              >
                <span className="font-display font-bold text-white text-sm">{g}</span>
              </motion.div>
            ))}
          </div>

          {/* All songs grid */}
          <h2 className="font-display text-xl font-bold text-white mb-4">All Songs</h2>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
          >
            {all.map(song => (
              <motion.div key={song._id} variants={cardVariants}>
                <SongCard song={song} queue={all} />
              </motion.div>
            ))}
          </motion.div>
        </>
      )}
    </motion.div>
  )
}
