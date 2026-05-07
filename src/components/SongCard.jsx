import { Play, Heart, MoreHorizontal } from "lucide-react"
import { useState } from "react"
import { useSelector } from "react-redux"

const SongCard = ({ song, handlePlay }) => {
  const [liked, setLiked] = useState(false)
  const { currentSong, isPlaying } = useSelector((state) => state.music)
  const isActive = currentSong?.id === song.id

  return (
    <div
      onClick={() => handlePlay(song)}
      className={`group relative w-44 p-3 rounded-xl transition-all duration-300 cursor-pointer
        ${isActive
          ? "bg-[#1a2e1a] ring-1 ring-green-500/30"
          : "bg-[#111111] hover:bg-[#1a1a1a]"
        }`}
    >
      {/* Thumbnail */}
      <div className="relative w-full aspect-square rounded-lg overflow-hidden mb-3 shadow-xl">
        <img
          src={song.thumbnail}
          alt={song.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition duration-300" />

        {/* Play Button */}
        <div className={`absolute bottom-2 right-2 w-10 h-10 rounded-full bg-green-500 text-black
          flex items-center justify-center shadow-xl shadow-black/50
          transition-all duration-300
          ${isActive && isPlaying
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"
          }`}
        >
          {isActive && isPlaying ? (
            <div className="flex items-end gap-0.5 h-4">
              <span className="w-0.5 bg-black rounded-full animate-[equalize_0.8s_ease-in-out_infinite]" style={{height: "40%"}} />
              <span className="w-0.5 bg-black rounded-full animate-[equalize_0.8s_ease-in-out_0.2s_infinite]" style={{height: "70%"}} />
              <span className="w-0.5 bg-black rounded-full animate-[equalize_0.8s_ease-in-out_0.4s_infinite]" style={{height: "50%"}} />
            </div>
          ) : (
            <Play size={18} fill="black" className="translate-x-0.5" />
          )}
        </div>

        {/* Like Button */}
        <button
          onClick={(e) => { e.stopPropagation(); setLiked(!liked) }}
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 backdrop-blur-sm
            flex items-center justify-center
            opacity-0 group-hover:opacity-100 transition duration-300 hover:scale-110"
        >
          <Heart
            size={13}
            className={liked ? "text-green-400 fill-green-400" : "text-white"}
          />
        </button>
      </div>

      {/* Song Info */}
      <div className="space-y-0.5 px-0.5">
        <h2 className={`font-semibold text-sm truncate transition
          ${isActive ? "text-green-400" : "text-white"}`}>
          {song.title}
        </h2>
        <p className="text-gray-500 text-xs truncate">{song.artist}</p>
      </div>

      {/* Duration Badge */}
      <div className="flex items-center justify-between mt-2 px-0.5">
        <span className="text-gray-600 text-[10px]">{song.duration || "3:45"}</span>
        <button
          onClick={(e) => e.stopPropagation()}
          className="opacity-0 group-hover:opacity-100 transition text-gray-500 hover:text-white"
        >
          <MoreHorizontal size={14} />
        </button>
      </div>
    </div>
  )
}

export default SongCard
