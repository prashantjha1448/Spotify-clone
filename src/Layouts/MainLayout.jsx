import React from 'react'
import { Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import MusicPlayer from '../components/MusicPlayer'
import Sidebar from '../components/Sidebar'

const MainLayout = () => {
  const { isAuthenticated } = useSelector((state) => state.auth)

  if (!isAuthenticated) return <Navigate to="/auth/login" replace />

  return (
    <div className="h-screen bg-[#0a0a0a] flex flex-col overflow-hidden font-sans">
      
      {/* Top Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <div className="flex flex-1 gap-2 px-2 pb-2 overflow-hidden">
        
        {/* Left Sidebar */}
        <Sidebar />

        {/* Center - Main Content */}
        <main className="flex-1 bg-gradient-to-b from-[#1a1a2e] to-[#0f0f0f] rounded-xl overflow-auto scrollbar-hide relative">
          {/* Ambient Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-green-500/10 blur-3xl rounded-full pointer-events-none" />
          <div className="relative z-10 p-6">
            <Outlet />
          </div>
        </main>

        {/* Right Panel - Queue */}
        <aside className="w-64 bg-[#111111] rounded-xl p-4 hidden xl:flex flex-col gap-4">
          <h3 className="text-white font-bold text-sm tracking-widest uppercase opacity-60">Queue</h3>
          <div className="flex-1 flex items-center justify-center">
            <p className="text-gray-600 text-xs text-center">Play a song to see your queue</p>
          </div>
        </aside>
      </div>

      {/* Bottom Music Player */}
      <MusicPlayer />
    </div>
  )
}

export default MainLayout
