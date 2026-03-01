import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { usePlayer } from '../context/PlayerContext'
import { songService, userService } from '../services/api'
import SongCard from '../components/music/SongCard'
import Playlist from '../components/music/Playlist'
import { pageVariants, staggerContainer, cardVariants, slideUp } from '../animations/animations'

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

export default function Home() {
  const { user } = useAuth()
  const { state } = usePlayer()
  const [songs, setSongs] = useState([])
  const [recent, setRecent] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await songService.getAll({ limit: 20 })
        setSongs(data.songs)
        if (user) {
          const { data: r } = await userService.getRecent()
          setRecent(r.recent)
        }
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [user])

  const currentColor = state.currentSong?.color || '#1DB954'

  return (
    <motion.div
      {...pageVariants}
      className="min-h-full pb-32"
    >
      {/* Hero header */}
      <div
        className="px-6 pt-8 pb-12 transition-all duration-1000"
        style={{
          background: `linear-gradient(180deg, ${currentColor}30 0%, transparent 100%)`
        }}
      >
        <motion.div {...slideUp}>
          <h1 className="font-display text-4xl font-bold text-white">
            {getGreeting()}{user ? `, ${user.name.split(' ')[0]}` : ''}
          </h1>
          <p className="text-muted mt-2 text-sm">Discover your next favorite track</p>
        </motion.div>

        {/* Quick picks — recently played or featured */}
        {recent.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-8">
            {recent.slice(0, 6).map(song => (
              <motion.div
                key={song._id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-3 bg-white/10 hover:bg-white/15 rounded-lg overflow-hidden cursor-pointer transition-colors"
                onClick={() => {}}
              >
                <img src={song.coverImage} alt={song.title} className="w-14 h-14 object-cover flex-shrink-0" />
                <span className="text-sm font-semibold text-white truncate pr-2">{song.title}</span>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <div className="px-6 space-y-10">
        {/* Featured section */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-2xl font-bold text-white">Featured Tracks</h2>
            <button className="text-xs font-semibold text-muted hover:text-white uppercase tracking-wider transition-colors">
              See all
            </button>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="rounded-xl overflow-hidden">
                  <div className="aspect-square shimmer rounded-xl mb-3" />
                  <div className="h-3 shimmer rounded w-3/4 mb-2" />
                  <div className="h-3 shimmer rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : (
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
            >
              {songs.slice(0, 5).map(song => (
                <motion.div key={song._id} variants={cardVariants}>
                  <SongCard song={song} queue={songs} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </section>

        {/* Recently Played */}
        {recent.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-2xl font-bold text-white">Recently Played</h2>
            </div>
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
            >
              {recent.slice(0, 4).map(song => (
                <motion.div key={song._id} variants={cardVariants}>
                  <SongCard song={song} queue={recent} />
                </motion.div>
              ))}
            </motion.div>
          </section>
        )}

        {/* All songs table */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-2xl font-bold text-white">All Songs</h2>
          </div>
          {!loading && <Playlist songs={songs} />}
        </section>
      </div>
    </motion.div>
  )
}
