import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { pageVariants, slideUp } from '../animations/animations'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    setLoading(true)
    try {
      await register(form)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center px-4">
      <motion.div {...pageVariants} className="w-full max-w-sm">
        <motion.div {...slideUp} className="text-center mb-10">
          <div className="w-14 h-14 rounded-full bg-accent mx-auto flex items-center justify-center text-black font-display font-bold text-2xl mb-4">
            M
          </div>
          <h1 className="font-display text-3xl font-bold text-white">Create account</h1>
          <p className="text-muted text-sm mt-2">Join Melodix for free</p>
        </motion.div>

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

          {[
            { key: 'name',     label: 'Full name',     type: 'text',     ph: 'Your name' },
            { key: 'email',    label: 'Email',         type: 'email',    ph: 'you@example.com' },
            { key: 'password', label: 'Password',      type: 'password', ph: '6+ characters' },
          ].map(({ key, label, type, ph }) => (
            <div key={key}>
              <label className="text-xs font-semibold text-muted uppercase tracking-wider block mb-1.5">
                {label}
              </label>
              <input
                type={type}
                value={form[key]}
                onChange={e => setForm({ ...form, [key]: e.target.value })}
                required
                placeholder={ph}
                className="w-full bg-surface-3 text-white text-sm px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-accent/40 placeholder-muted/60 transition-all"
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-accent hover:bg-accent-light disabled:opacity-50 disabled:cursor-not-allowed text-black font-semibold text-sm py-3 rounded-xl transition-colors"
          >
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </motion.form>

        <p className="text-center text-muted text-sm mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-white font-semibold hover:text-accent transition-colors">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
