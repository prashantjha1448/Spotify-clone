import { Home, Search, Library, Plus, Heart, Music2 } from "lucide-react"
import { useNavigate } from "react-router-dom"

const Sidebar = () => {
  const navigate = useNavigate()

  const playlists = [
    { name: "Liked Songs", count: "124 songs", icon: "💚" },
    { name: "Chill Vibes", count: "32 songs", icon: "🌊" },
    { name: "Late Night Drive", count: "18 songs", icon: "🌙" },
    { name: "Workout Mix", count: "45 songs", icon: "🔥" },
  ]

  return (
    <aside className="w-64 flex flex-col gap-2 shrink-0">
      
      {/* Nav Links */}
      <div className="bg-[#111111] rounded-xl p-4 flex flex-col gap-1">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-4 px-3 py-2.5 rounded-lg text-white font-semibold hover:bg-white/5 transition group"
        >
          <Home size={22} className="text-white" />
          <span className="text-sm">Home</span>
        </button>

        <button className="flex items-center gap-4 px-3 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition">
          <Search size={22} />
          <span className="text-sm font-medium">Search</span>
        </button>
      </div>

      {/* Library */}
      <div className="bg-[#111111] rounded-xl p-4 flex flex-col gap-3 flex-1 overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-gray-400">
            <Library size={22} />
            <span className="text-sm font-semibold">Your Library</span>
          </div>
          <button className="w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition">
            <Plus size={16} />
          </button>
        </div>

        {/* Playlist Items */}
        <div className="flex flex-col gap-1 overflow-auto scrollbar-hide">
          {playlists.map((pl, i) => (
            <button
              key={i}
              className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-white/5 transition group text-left"
            >
              <div className="w-10 h-10 rounded-md bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-lg shrink-0">
                {pl.icon}
              </div>
              <div className="min-w-0">
                <p className="text-white text-sm font-medium truncate group-hover:text-green-400 transition">
                  {pl.name}
                </p>
                <p className="text-gray-500 text-xs truncate">{pl.count}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
