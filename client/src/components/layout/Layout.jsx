import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import MusicPlayer from '../player/MusicPlayer'
import { usePlayer } from '../../context/PlayerContext'

export default function Layout() {
  const { state } = usePlayer()

  return (
    <div className="flex h-screen bg-surface overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto bg-gradient-to-b from-surface-2 to-surface">
          <Outlet />
        </main>
      </div>

      {/* Fixed bottom player */}
      {state.currentSong && <MusicPlayer />}
    </div>
  )
}
