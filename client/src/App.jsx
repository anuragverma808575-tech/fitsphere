import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { AuthProvider } from './context/AuthContext'
import { PlayerProvider } from './context/PlayerContext'
import Layout from './components/layout/Layout'
import ProtectedRoute from './components/ProtectedRoute'

import Home from './pages/Home'
import Search from './pages/Search'
import Library from './pages/Library'
import Login from './pages/Login'
import Register from './pages/Register'
import Admin from './pages/Admin'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <PlayerProvider>
          <AnimatePresence mode="wait">
            <Routes>
              {/* Auth pages — no layout */}
              <Route path="/login"    element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* App pages — with layout */}
              <Route element={<Layout />}>
                <Route path="/"        element={<Home />} />
                <Route path="/search"  element={<Search />} />
                <Route path="/library" element={<Library />} />
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute adminOnly>
                      <Admin />
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </AnimatePresence>
        </PlayerProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
