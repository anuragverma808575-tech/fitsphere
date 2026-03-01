import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { songService } from '../services/api'
import { pageVariants, slideUp } from '../animations/animations'

function formatTime(sec) {
  if (!sec) return '-'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

const COLORS = ['#1DB954','#E91E63','#9C27B0','#FF5722','#FF9800','#00BCD4','#4CAF50','#607D8B']

export default function Admin() {
  const { isAdmin } = useAuth()
  const navigate = useNavigate()
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ title: '', artist: '', album: '', audioUrl: '', duration: '', color: '#1DB954' })
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!isAdmin) { navigate('/'); return }
    load()
  }, [isAdmin])

  const load = async () => {
    setLoading(true)
    try {
      const { data } = await songService.getAll({ limit: 100 })
      setSongs(data.songs)
    } finally { setLoading(false) }
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setMessage('')
    try {
      await songService.addSong({ ...form, duration: Number(form.duration) })
      setMessage('✅ Song added successfully!')
      setForm({ title: '', artist: '', album: '', audioUrl: '', duration: '', color: '#1DB954' })
      load()
    } catch (err) {
      setMessage(`❌ ${err.response?.data?.message || 'Failed to add song'}`)
    } finally { setSubmitting(false) }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this song?')) return
    try {
      await songService.deleteSong(id)
      setSongs(prev => prev.filter(s => s._id !== id))
    } catch (err) { alert('Failed to delete') }
  }

  return (
    <motion.div {...pageVariants} className="min-h-full pb-32 px-6 pt-6">
      <motion.div {...slideUp} className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-2 h-8 rounded-full bg-accent" />
          <h1 className="font-display text-3xl font-bold text-white">Admin Panel</h1>
        </div>
        <p className="text-muted text-sm">Manage your music catalog</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Add Song Form */}
        <motion.div {...slideUp} className="glass rounded-2xl p-6">
          <h2 className="font-display text-xl font-bold text-white mb-5">Add New Song</h2>

          {message && (
            <div className={`text-sm px-4 py-2.5 rounded-lg mb-4 ${
              message.startsWith('✅') ? 'bg-accent/15 text-accent' : 'bg-red-500/15 text-red-400'
            }`}>
              {message}
            </div>
          )}

          <form onSubmit={handleAdd} className="space-y-4">
            {[
              { key: 'title',    label: 'Song Title',   ph: 'e.g. Midnight Jazz', required: true },
              { key: 'artist',   label: 'Artist',       ph: 'e.g. Blue Note',     required: true },
              { key: 'album',    label: 'Album',        ph: 'e.g. After Hours',   required: false },
              { key: 'audioUrl', label: 'Audio URL',    ph: 'https://...',        required: true },
              { key: 'duration', label: 'Duration (s)', ph: '180',                required: false, type: 'number' },
            ].map(({ key, label, ph, required, type }) => (
              <div key={key}>
                <label className="text-xs font-semibold text-muted uppercase tracking-wider block mb-1">
                  {label} {required && <span className="text-accent">*</span>}
                </label>
                <input
                  type={type || 'text'}
                  value={form[key]}
                  onChange={e => setForm({ ...form, [key]: e.target.value })}
                  placeholder={ph}
                  required={required}
                  className="w-full bg-surface-3 text-white text-sm px-4 py-2.5 rounded-xl outline-none focus:ring-2 focus:ring-accent/40 placeholder-muted/40 transition-all"
                />
              </div>
            ))}

            {/* Color picker */}
            <div>
              <label className="text-xs font-semibold text-muted uppercase tracking-wider block mb-2">
                Accent Color
              </label>
              <div className="flex gap-2 flex-wrap">
                {COLORS.map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setForm({ ...form, color: c })}
                    className={`w-8 h-8 rounded-full transition-transform hover:scale-110 ${
                      form.color === c ? 'ring-2 ring-white ring-offset-2 ring-offset-surface scale-110' : ''
                    }`}
                    style={{ background: c }}
                  />
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-accent hover:bg-accent-light disabled:opacity-50 text-black font-semibold text-sm py-3 rounded-xl transition-colors"
            >
              {submitting ? 'Adding...' : '+ Add Song'}
            </button>
          </form>
        </motion.div>

        {/* Song List */}
        <div>
          <h2 className="font-display text-xl font-bold text-white mb-5">
            Catalog <span className="text-muted text-base font-normal">({songs.length})</span>
          </h2>
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-16 shimmer rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
              {songs.map(song => (
                <motion.div
                  key={song._id}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex items-center gap-3 p-3 bg-surface-2 hover:bg-surface-3 rounded-xl transition-colors group"
                >
                  <img src={song.coverImage} alt={song.title} className="w-10 h-10 rounded object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-white truncate">{song.title}</div>
                    <div className="text-xs text-muted truncate">{song.artist} · {formatTime(song.duration)}</div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <span>{song.plays} plays</span>
                    <button
                      onClick={() => handleDelete(song._id)}
                      className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 transition-all p-1"
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                      </svg>
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
