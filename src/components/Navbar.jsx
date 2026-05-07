import { Search, Bell, ChevronDown, LogOut } from "lucide-react"
import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { logOut } from "../features/Authslice"

const Navbar = () => {
  const { user } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)

  const handleLogout = () => {
    dispatch(logOut())
    navigate("/auth/login")
  }

  // Get initials for avatar
  const initials = user?.username
    ? user.username.slice(0, 2).toUpperCase()
    : user?.emailOrUsername?.slice(0, 2).toUpperCase() || "SP"

  return (
    <header className="flex items-center justify-between px-4 py-3 shrink-0">
      
      {/* Logo */}
      <div className="flex items-center gap-3">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg"
          alt="Spotify"
          className="w-8 h-8"
        />
        <span className="text-white font-bold text-xl tracking-tight hidden md:block">
          Spotify
        </span>
      </div>

      {/* Search Bar */}
      <div className="flex items-center bg-[#1a1a1a] border border-white/10 px-4 py-2.5 rounded-full w-[380px] focus-within:border-white/30 focus-within:bg-[#222] transition gap-3">
        <Search className="text-gray-400 w-4 h-4 shrink-0" />
        <input
          type="text"
          placeholder="What do you want to play?"
          className="bg-transparent outline-none text-white w-full placeholder-gray-500 text-sm"
        />
        <div className="w-px h-4 bg-gray-600" />
        <span className="text-gray-500 text-xs whitespace-nowrap">Browse</span>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        
        <button className="text-gray-300 hover:text-white text-sm font-semibold px-4 py-1.5 rounded-full hover:bg-white/10 transition hidden md:block">
          Explore Premium
        </button>

        <button className="relative w-8 h-8 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition">
          <Bell size={18} />
          <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-green-500 rounded-full border border-[#0a0a0a]" />
        </button>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="flex items-center gap-2 bg-[#1a1a1a] hover:bg-[#252525] border border-white/10 rounded-full pl-1 pr-3 py-1 transition"
          >
            <div className="w-7 h-7 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-xs">{initials}</span>
            </div>
            <span className="text-white text-sm font-medium hidden md:block max-w-[80px] truncate">
              {user?.username || user?.emailOrUsername || "User"}
            </span>
            <ChevronDown size={14} className={`text-gray-400 transition-transform ${showMenu ? "rotate-180" : ""}`} />
          </button>

          {/* Dropdown Menu */}
          {showMenu && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-[#282828] rounded-lg shadow-2xl border border-white/10 overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-white/10">
                <p className="text-white text-sm font-semibold truncate">
                  {user?.username || "User"}
                </p>
                <p className="text-gray-400 text-xs truncate mt-0.5">
                  {user?.email || user?.emailOrUsername}
                </p>
              </div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 transition text-sm"
              >
                <LogOut size={15} />
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar
