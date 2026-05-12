import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { addSongToPlaylist, createPlaylist } from "../features/playListSlice"
import { ListPlus, Check, Plus, ChevronRight } from "lucide-react"
import { nanoid } from "nanoid"


// ─────────────────────────────────────────────

const AddToPlaylist = ({ song, position = "bottom" }) => {
    const dispatch = useDispatch()

   
    const { playlists } = useSelector((state) => state.playlist)

  
    const [isOpen, setIsOpen] = useState(false)

 
    const [addedTo, setAddedTo] = useState([])


    const [showNewInput, setShowNewInput] = useState(false)
    const [newName, setNewName] = useState("")

    
    const handleAdd = (playlistId) => {
        dispatch(addSongToPlaylist({ playlistId, song }))

        
        setAddedTo(prev => [...prev, playlistId])

     
        setTimeout(() => {
            setAddedTo(prev => prev.filter(id => id !== playlistId))
        }, 1500)
    }

   
    const handleCreateAndAdd = () => {
        if (!newName.trim()) return

        const tempId = nanoid() 
       
        dispatch(createPlaylist(newName.trim()))

        setNewName("")
        setShowNewInput(false)

     
    }

    return (
       
        <div className="relative" onClick={(e) => e.stopPropagation()}>

            {/* Trigger Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-1.5 text-gray-400 hover:text-white transition text-xs px-2 py-1 rounded-md hover:bg-white/10"
            >
                <ListPlus size={14} />
                <span>Add to playlist</span>
                <ChevronRight size={12} className={`transition-transform ${isOpen ? "rotate-90" : ""}`} />
            </button>

            {/* Dropdown */}
            {isOpen && (
                <div className={`absolute ${position === "top" ? "bottom-full mb-2" : "top-full mt-2"}
                    left-0 z-50 w-52 bg-[#282828] rounded-lg shadow-2xl border border-white/10 overflow-hidden`}
                >
                    {/* Header */}
                    <div className="px-3 py-2 border-b border-white/10">
                        <p className="text-white text-xs font-semibold">Add to playlist</p>
                    </div>

                    {/* Playlist List */}
                    <div className="max-h-48 overflow-auto">
                        {playlists.length === 0 ? (
                            // Koi playlist nahi → message
                            <p className="text-gray-500 text-xs text-center py-4 px-3">
                                No playlists yet. Create one below!
                            </p>
                        ) : (
                            playlists.map((pl) => {
                                const isAdded = addedTo.includes(pl.id)
                                return (
                                    <button
                                        key={pl.id}
                                        onClick={() => handleAdd(pl.id)}
                                        className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-white/5 transition text-left"
                                    >
                                        {/* Playlist Avatar */}
                                        <div className="w-8 h-8 rounded bg-gradient-to-br from-green-400 to-emerald-700 flex items-center justify-center text-black font-bold text-xs shrink-0">
                                            {pl.name.slice(0, 1).toUpperCase()}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <p className="text-white text-xs font-medium truncate">{pl.name}</p>
                                            <p className="text-gray-500 text-[10px]">
                                                {pl.songs.length} songs
                                            </p>
                                        </div>

                                        {/* Added checkmark ya plus icon */}
                                        {isAdded ? (
                                            <Check size={14} className="text-green-400 shrink-0" />
                                        ) : (
                                            <Plus size={14} className="text-gray-500 shrink-0" />
                                        )}
                                    </button>
                                )
                            })
                        )}
                    </div>

                    {/* New Playlist Option */}
                    <div className="border-t border-white/10 p-2">
                        {showNewInput ? (
                            // Input box dikhao
                            <div className="flex items-center gap-1">
                                <input
                                    autoFocus
                                    value={newName}
                                    onChange={(e) => setNewName(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") handleCreateAndAdd()
                                        if (e.key === "Escape") setShowNewInput(false)
                                    }}
                                    placeholder="Playlist name..."
                                    className="flex-1 bg-[#1a1a1a] text-white text-xs px-2 py-1.5 rounded outline-none border border-white/10 focus:border-green-500/50"
                                />
                                <button
                                    onClick={handleCreateAndAdd}
                                    className="text-green-400 text-xs font-semibold px-2 py-1.5 hover:text-green-300"
                                >
                                    Create
                                </button>
                            </div>
                        ) : (
                            // "New Playlist" button
                            <button
                                onClick={() => setShowNewInput(true)}
                                className="w-full flex items-center gap-2 text-green-400 hover:text-green-300 text-xs px-2 py-1.5 rounded hover:bg-white/5 transition"
                            >
                                <Plus size={13} />
                                New Playlist
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

export default AddToPlaylist