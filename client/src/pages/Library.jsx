import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { userService } from '../services/api'
import Playlist from '../components/music/Playlist'
import { pageVariants, slideUp } from '../animations/animations'
import { Link } from 'react-router-dom'

const tabs = ['Liked Songs', 'Recently Played']

export default function Library() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState(0)
  const [liked, setLiked] = useState([])
  const [recent, setRecent] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    const load = async () => {
      try {
        const [likedRes, recentRes] = await Promise.all([
          userService.getLiked(),
          userService.getRecent(),
        ])
        setLiked(likedRes.data.songs)
        setRecent(recentRes.data.recent)
      } catch (e) { console.error(e) }
      finally { setLoading(false) }
    }
    load()
  }, [user])

  if (!user) return (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-center px-6">
      <div className="text-6xl mb-2">🔒</div>
      <h2 className="font-display text-2xl font-bold text-white">Your library awaits</h2>
      <p className="text-muted text-sm max-w-xs">Log in to access your liked songs and listening history</p>
      <Link to="/login" className="mt-2 bg-accent hover:bg-accent-light text-black font-semibold text-sm px-6 py-2.5 rounded-full transition-colors">
        Log in
      </Link>
    </div>
  )

  const currentList = activeTab === 0 ? liked : recent

  return (
    <motion.div {...pageVariants} className="min-h-full pb-32 px-6 pt-6">
      <motion.div {...slideUp}>
        <h1 className="font-display text-3xl font-bold text-white mb-2">Your Library</h1>
        <p className="text-muted text-sm mb-6">{liked.length} liked · {recent.length} recently played</p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeTab === i
                ? 'bg-white text-black'
                : 'bg-surface-3 text-muted hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4 p-3">
              <div className="w-10 h-10 shimmer rounded" />
              <div className="flex-1 space-y-2">
                <div className="h-3 shimmer rounded w-1/3" />
                <div className="h-3 shimmer rounded w-1/5" />
              </div>
            </div>
          ))}
        </div>
      ) : currentList.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">{activeTab === 0 ? '💔' : '🕐'}</div>
          <h3 className="text-white font-semibold mb-2">
            {activeTab === 0 ? 'No liked songs yet' : 'Nothing played yet'}
          </h3>
          <p className="text-muted text-sm">
            {activeTab === 0 ? 'Heart songs you love while listening' : 'Start playing some music!'}
          </p>
        </div>
      ) : (
        <Playlist songs={currentList} />
      )}
    </motion.div>
  )
}
