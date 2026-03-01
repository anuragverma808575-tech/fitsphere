import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'

export default function Navbar({ onSearch }) {
  const { user, isAdmin } = useAuth()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  const handleSearch = (e) => {
    setQuery(e.target.value)
    if (onSearch) onSearch(e.target.value)
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="sticky top-0 z-10 flex items-center justify-between px-6 py-3 bg-surface-2/80 backdrop-blur-xl border-b border-white/5"
    >
      {/* Nav arrows */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => navigate(-1)}
          className="w-8 h-8 rounded-full bg-black/60 flex items-center justify-center text-muted hover:text-white transition-colors"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
          </svg>
        </button>
        <button
          onClick={() => navigate(1)}
          className="w-8 h-8 rounded-full bg-black/60 flex items-center justify-center text-muted hover:text-white transition-colors"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
          </svg>
        </button>
      </div>

      {/* Search */}
      <div className="relative flex-1 max-w-sm mx-6">
        <svg
          viewBox="0 0 24 24" fill="currentColor" width="16" height="16"
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
        >
          <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
        </svg>
        <input
          type="text"
          value={query}
          onChange={handleSearch}
          placeholder="Search songs, artists..."
          className="w-full bg-surface-3 text-white text-sm placeholder-muted pl-9 pr-4 py-2 rounded-full outline-none focus:ring-1 focus:ring-accent/50 transition-all"
        />
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {isAdmin && (
          <button
            onClick={() => navigate('/admin')}
            className="text-xs font-semibold text-black bg-accent hover:bg-accent-light px-3 py-1.5 rounded-full transition-colors"
          >
            Admin
          </button>
        )}
        {user ? (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center text-accent font-semibold text-sm">
              {user.name?.[0]?.toUpperCase()}
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button onClick={() => navigate('/login')} className="text-sm text-muted hover:text-white transition-colors font-medium">
              Log in
            </button>
            <button onClick={() => navigate('/register')} className="text-sm font-semibold text-black bg-white hover:bg-gray-200 px-4 py-1.5 rounded-full transition-colors">
              Sign up
            </button>
          </div>
        )}
      </div>
    </motion.header>
  )
}
