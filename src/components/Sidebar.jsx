import { Home, Search, Library, Plus, X } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { createPlaylist, deletePlaylist } from "../features/playListSlice"

const Sidebar = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()

    
    const { playlists } = useSelector((state) => state.playlist)

    
    const [showInput, setShowInput] = useState(false)
    const [newName, setNewName] = useState("")

    
    const handlePlusClick = () => {
        setShowInput(true)
        setNewName("")
    }

   
    const handleCreate = () => {
        if (newName.trim() === "") return   
        dispatch(createPlaylist(newName.trim()))
        setNewName("")
        setShowInput(false)
    }

   
    const handleKeyDown = (e) => {
        if (e.key === "Enter") handleCreate()
        if (e.key === "Escape") setShowInput(false)
    }

    return (
        <aside className="w-64 flex flex-col gap-2 shrink-0">

            {/* Nav Links */}
            <div className="bg-[#111111] rounded-xl p-4 flex flex-col gap-1">
                <button
                    onClick={() => navigate("/")}
                    className="flex items-center gap-4 px-3 py-2.5 rounded-lg text-white font-semibold hover:bg-white/5 transition"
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

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-gray-400">
                        <Library size={22} />
                        <span className="text-sm font-semibold">Your Library</span>
                    </div>

                    {/* ✅ Plus click → new playlist input */}
                    <button
                        onClick={handlePlusClick}
                        className="w-7 h-7 rounded-full hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition"
                    >
                        <Plus size={16} />
                    </button>
                </div>

                {/* ✅ New Playlist Input — Plus click pe dikhta hai */}
                {showInput && (
                    <div className="flex items-center gap-2 bg-[#1a1a1a] rounded-lg px-3 py-2 border border-white/10 focus-within:border-green-500/50 transition">
                        <input
                            autoFocus
                            type="text"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Playlist name..."
                            className="flex-1 bg-transparent text-white text-sm outline-none placeholder-gray-600"
                        />
                        {/* Confirm */}
                        <button
                            onClick={handleCreate}
                            className="text-green-400 hover:text-green-300 transition text-xs font-semibold"
                        >
                            Create
                        </button>
                        {/* Cancel */}
                        <button
                            onClick={() => setShowInput(false)}
                            className="text-gray-500 hover:text-white transition"
                        >
                            <X size={13} />
                        </button>
                    </div>
                )}

                {/* ✅ Playlist List — Redux store se */}
                <div className="flex flex-col gap-1 overflow-auto scrollbar-hide flex-1">

                    {/* Playlists hain toh dikhao */}
                    {playlists.length > 0 ? (
                        playlists.map((pl) => (
                            <button
                                key={pl.id}
                                className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-white/5 transition group text-left w-full"
                            >
                                {/* Playlist Avatar */}
                                <div className="w-10 h-10 rounded-md bg-gradient-to-br from-green-400 to-emerald-700 flex items-center justify-center text-lg shrink-0 font-bold text-black">
                                    {pl.name.slice(0, 1).toUpperCase()}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="text-white text-sm font-medium truncate group-hover:text-green-400 transition">
                                        {pl.name}
                                    </p>
                                    <p className="text-gray-500 text-xs">
                                        {pl.songs.length} {pl.songs.length === 1 ? "song" : "songs"}
                                    </p>
                                </div>

                                {/* Delete button — hover pe dikhta hai */}
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        dispatch(deletePlaylist(pl.id))
                                    }}
                                    className="opacity-0 group-hover:opacity-100 transition text-gray-500 hover:text-red-400 shrink-0"
                                >
                                    <X size={14} />
                                </button>
                            </button>
                        ))
                    ) : (
                        // Koi playlist nahi → empty state
                        <div className="flex-1 flex flex-col items-center justify-center gap-2 py-8">
                            <p className="text-gray-600 text-xs text-center">
                                Create your first playlist
                            </p>
                            <button
                                onClick={handlePlusClick}
                                className="text-green-400 text-xs hover:text-green-300 transition underline"
                            >
                                + New Playlist
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </aside>
    )
}

export default Sidebar