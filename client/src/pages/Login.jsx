import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { pageVariants, slideUp } from '../animations/animations'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(form)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const fillDemo = (role) => {
    if (role === 'admin') setForm({ email: 'admin@melodix.com', password: 'admin123' })
    else setForm({ email: 'user@melodix.com', password: 'user123' })
  }

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center px-4">
      <motion.div
        {...pageVariants}
        className="w-full max-w-sm"
      >
        {/* Logo */}
        <motion.div {...slideUp} className="text-center mb-10">
          <div className="w-14 h-14 rounded-full bg-accent mx-auto flex items-center justify-center text-black font-display font-bold text-2xl mb-4">
            M
          </div>
          <h1 className="font-display text-3xl font-bold text-white">Welcome back</h1>
          <p className="text-muted text-sm mt-2">Sign in to Melodix</p>
        </motion.div>

        {/* Demo buttons */}
        <motion.div {...slideUp} className="flex gap-2 mb-6">
          <button
            onClick={() => fillDemo('user')}
            className="flex-1 py-2 text-xs font-semibold rounded-lg bg-surface-3 text-muted hover:text-white hover:bg-surface-4 transition-colors"
          >
            Demo User
          </button>
          <button
            onClick={() => fillDemo('admin')}
            className="flex-1 py-2 text-xs font-semibold rounded-lg bg-accent/20 text-accent hover:bg-accent/30 transition-colors"
          >
            Demo Admin
          </button>
        </motion.div>

        {/* Form */}
        <motion.form
          {...slideUp}
          onSubmit={handleSubmit}
          className="glass rounded-2xl p-6 space-y-4"
        >
          {error && (
            <div className="bg-red-500/15 border border-red-500/30 text-red-400 text-sm px-4 py-2.5 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-muted uppercase tracking-wider block mb-1.5">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
              placeholder="you@example.com"
              className="w-full bg-surface-3 text-white text-sm px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-accent/40 placeholder-muted/60 transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-muted uppercase tracking-wider block mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              required
              placeholder="••••••••"
              className="w-full bg-surface-3 text-white text-sm px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-accent/40 placeholder-muted/60 transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-accent hover:bg-accent-light disabled:opacity-50 disabled:cursor-not-allowed text-black font-semibold text-sm py-3 rounded-xl transition-colors"
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </motion.form>

        <p className="text-center text-muted text-sm mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-white font-semibold hover:text-accent transition-colors">
            Sign up
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
