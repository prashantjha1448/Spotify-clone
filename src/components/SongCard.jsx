import { Play, Heart } from "lucide-react"
import { useState } from "react"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import AddToPlaylist from "./AddToPlaylist"



const SongCard = ({ song, handlePlay }) => {
    const navigate = useNavigate()

    
    const [liked, setLiked] = useState(false)
    const [showMenu, setShowMenu] = useState(false)

    
    const { currentSong, isPlaying } = useSelector((state) => state.music)
    const isActive = currentSong?.id === song.id // kya ye wali song chal rahi hai?

   
    const handleClick = () => {
        handlePlay(song)
        navigate("/player")
    }

    return (
        <div
            onClick={handleClick}
            className={`group relative w-44 p-3 rounded-xl transition-all duration-300 cursor-pointer
                ${isActive
                    ? "bg-[#1a2e1a] ring-1 ring-green-500/30"  
                    : "bg-[#111111] hover:bg-[#1a1a1a]"        
                }`}
        >
            {/* ── Thumbnail Section ── */}
            <div className="relative w-full aspect-square rounded-lg overflow-hidden mb-3 shadow-xl">
                <img
                    src={song.thumbnail}
                    alt={song.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />

                {/* Dark overlay on hover */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition duration-300" />

                {/* Play button — hover pe dikhta hai */}
                <div className={`absolute bottom-2 right-2 w-10 h-10 rounded-full bg-green-500
                    flex items-center justify-center shadow-xl transition-all duration-300
                    ${isActive && isPlaying
                        ? "opacity-100 translate-y-0"                                       // chal raha hai → hamesha dikhao
                        : "opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0" // hover pe dikhao
                    }`}
                >
                    {/* Active song → equalizer animation, warna play icon */}
                    {isActive && isPlaying ? (
                        <div className="flex items-end gap-0.5 h-4">
                            <span className="w-0.5 bg-black rounded-full animate-bounce" style={{ height: "40%", animationDelay: "0ms" }} />
                            <span className="w-0.5 bg-black rounded-full animate-bounce" style={{ height: "70%", animationDelay: "150ms" }} />
                            <span className="w-0.5 bg-black rounded-full animate-bounce" style={{ height: "50%", animationDelay: "300ms" }} />
                        </div>
                    ) : (
                        <Play size={18} fill="black" className="translate-x-0.5" />
                    )}
                </div>

                {/* Like button — top right, hover pe dikhta hai */}
                <button
                    onClick={(e) => {
                        e.stopPropagation() // card ka click mat chalne do
                        setLiked(!liked)
                    }}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 backdrop-blur-sm
                        flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                >
                    <Heart size={13} className={liked ? "text-green-400 fill-green-400" : "text-white"} />
                </button>
            </div>

            {/* ── Song Info ── */}
            <div className="space-y-0.5 px-0.5">
                <h2 className={`font-semibold text-sm truncate ${isActive ? "text-green-400" : "text-white"}`}>
                    {song.title}
                </h2>
                <p className="text-gray-500 text-xs truncate">{song.artist}</p>
            </div>

            {/* ── Bottom Row: Duration + Add to Playlist ── */}
            <div
                className="mt-2 px-0.5"
                onClick={(e) => e.stopPropagation()} // playlist click se card click mat ho
            >
                <div className="flex items-center justify-between">
                    <span className="text-gray-600 text-[10px]">{song.duration || "3:45"}</span>
                </div>

                {/* ✅ Add to Playlist dropdown — hover pe dikhta hai */}
                <div className="mt-1 opacity-0 group-hover:opacity-100 transition">
                    <AddToPlaylist song={song} position="top" />
                </div>
            </div>
        </div>
    )
}

export default SongCard