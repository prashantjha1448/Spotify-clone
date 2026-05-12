import { Outlet, Navigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Navbar from '../components/Navbar'
import MusicPlayer from '../components/MusicPlayer'
import Sidebar from '../components/Sidebar'
import Queue from '../components/Queue'
import { useSong } from '../hooks/Songs'  

const MainLayout = () => {
    const { isAuthenticated } = useSelector((state) => state.auth)
    const location = useLocation()

    useSong()  

    if (!isAuthenticated) return <Navigate to="/auth/login" replace />

    const isPlayerPage = location.pathname === "/player"

    return (
        <div className="h-screen bg-[#0a0a0a] flex flex-col overflow-hidden">
            <Navbar />
            <div className="flex flex-1 gap-2 px-2 pb-2 overflow-hidden">
                <Sidebar />
                <main className="flex-1 bg-gradient-to-b from-[#1a1a2e] to-[#0f0f0f] rounded-xl overflow-auto scrollbar-hide relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-green-500/10 blur-3xl rounded-full pointer-events-none" />
                    <div className="relative z-10 p-6">
                        <Outlet />
                    </div>
                </main>
                <Queue />
            </div>
            {!isPlayerPage && <MusicPlayer />}
        </div>
    )
}

export default MainLayout