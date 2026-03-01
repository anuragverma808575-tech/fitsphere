import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'
import { slideInLeft } from '../../animations/animations'

const NavIcon = ({ d }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d={d} />
  </svg>
)

const navItems = [
  { to: '/',        label: 'Home',     icon: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z' },
  { to: '/search',  label: 'Search',   icon: 'M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z' },
  { to: '/library', label: 'Library',  icon: 'M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z' },
]

const playlists = ['Chill Vibes', 'Workout Mix', 'Late Night Drive', 'Focus Mode', 'Morning Calm']

export default function Sidebar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <motion.aside
      {...slideInLeft}
      className="w-60 min-w-[240px] flex flex-col bg-black h-full select-none"
    >
      {/* Logo */}
      <div className="px-6 py-6 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-accent flex items-center justify-center text-black font-display font-bold text-lg">
          M
        </div>
        <span className="font-display font-bold text-xl tracking-tight text-white">Melodix</span>
      </div>

      {/* Nav */}
      <nav className="px-3 mb-6">
        {navItems.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-4 px-3 py-2.5 rounded-lg mb-0.5 text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-surface-3 text-white'
                  : 'text-muted hover:text-white hover:bg-surface-3/50'
              }`
            }
          >
            <NavIcon d={icon} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Divider */}
      <div className="mx-6 border-t border-surface-3 mb-4" />

      {/* Playlists */}
      <div className="px-6 flex-1 overflow-y-auto">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-semibold text-muted uppercase tracking-widest">Playlists</span>
          <button className="w-5 h-5 rounded-full bg-surface-3 flex items-center justify-center text-muted hover:text-white hover:bg-surface-4 transition-colors">
            <svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12">
              <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
            </svg>
          </button>
        </div>
        <div className="space-y-1">
          {playlists.map((p) => (
            <button
              key={p}
              className="block w-full text-left text-sm text-muted hover:text-white py-1.5 transition-colors truncate"
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* User */}
      {user && (
        <div className="px-4 py-4 border-t border-surface-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center text-accent font-semibold text-sm flex-shrink-0">
            {user.name?.[0]?.toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white text-xs font-semibold truncate">{user.name}</div>
            <div className="text-muted text-[10px] truncate">{user.role}</div>
          </div>
          <button
            onClick={handleLogout}
            title="Logout"
            className="text-muted hover:text-white transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
            </svg>
          </button>
        </div>
      )}
    </motion.aside>
  )
}
