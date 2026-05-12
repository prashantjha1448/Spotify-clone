import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Heart, Volume2, ChevronDown, MoreHorizontal } from "lucide-react"
import { useSelector, useDispatch } from "react-redux"
import { playSong, pauseSong, nextSong, prevSong, repeatSong, shuffleSong, seekTo } from "../features/Songsclice"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return "0:00"
    const m = Math.floor(seconds / 60)
    const s = Math.floor(seconds % 60).toString().padStart(2, "0")
    return `${m}:${s}`
}

const SongDetailPage = () => {
    const { currentSong, isPlaying, isRepeat, isShuffle, currentTime, duration } = useSelector((state) => state.music)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [liked, setLiked] = useState(false)

    const progress = duration > 0 ? (currentTime / duration) * 100 : 0

    const handleSeek = (e) => {
        const bar = e.currentTarget
        const rect = bar.getBoundingClientRect()
        const clickX = e.clientX - rect.left
        const newTime = (clickX / rect.width) * duration
        dispatch(seekTo(newTime))
    }

    // Koi song nahi chal raha → wapas jao
    if (!currentSong) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-4">
                <span className="text-6xl">🎵</span>
                <p>No song selected</p>
                <button
                    onClick={() => navigate(-1)}
                    className="text-green-400 underline text-sm"
                >
                    Go back
                </button>
            </div>
        )
    }

    return (
        <div className="min-h-full flex flex-col items-center justify-center py-8 px-4">

            {/* Back Button */}
            <div className="w-full max-w-sm mb-6 flex items-center justify-between">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition group"
                >
                    <ChevronDown size={22} className="group-hover:-translate-y-0 -rotate-90 transition" />
                    <span className="text-sm font-medium">Now Playing</span>
                </button>
                <button className="text-gray-400 hover:text-white transition">
                    <MoreHorizontal size={20} />
                </button>
            </div>

            {/* Album Art — bada */}
            <div className="relative mb-8">
                <div className={`w-72 h-72 rounded-2xl overflow-hidden shadow-2xl shadow-black/80 transition-all duration-500 ${isPlaying ? "scale-100" : "scale-95"}`}>
                    <img
                        src={currentSong.thumbnail}
                        alt={currentSong.title}
                        className="w-full h-full object-cover"
                    />
                </div>
                {/* Glow effect */}
                <div
                    className="absolute inset-0 rounded-2xl blur-3xl opacity-20 -z-10 scale-110"
                    style={{ backgroundImage: `url(${currentSong.thumbnail})`, backgroundSize: "cover" }}
                />
            </div>

            {/* Song Info + Like */}
            <div className="w-full max-w-sm flex items-center justify-between mb-6">
                <div className="min-w-0">
                    <h1 className="text-white text-2xl font-bold truncate">{currentSong.title}</h1>
                    <p className="text-gray-400 text-sm mt-1">{currentSong.artist}</p>
                </div>
                <button
                    onClick={() => setLiked(!liked)}
                    className="shrink-0 ml-4 transition-transform hover:scale-110"
                >
                    <Heart
                        size={24}
                        className={liked ? "text-green-400 fill-green-400" : "text-gray-500"}
                    />
                </button>
            </div>

            {/* ✅ Seek Bar — bada wala */}
            <div className="w-full max-w-sm mb-6">
                <div
                    className="w-full h-1.5 bg-[#333] rounded-full cursor-pointer group relative mb-2"
                    onClick={handleSeek}
                >
                    <div
                        className="h-full bg-white group-hover:bg-green-400 rounded-full transition-colors relative"
                        style={{ width: `${progress}%` }}
                    >
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full translate-x-1/2 shadow-lg opacity-0 group-hover:opacity-100 transition" />
                    </div>
                </div>
                <div className="flex justify-between text-gray-500 text-xs">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                </div>
            </div>

            {/* Controls — bade */}
            <div className="w-full max-w-sm flex items-center justify-between mb-8">
                <button
                    onClick={() => dispatch(shuffleSong())}
                    className={`transition hover:scale-110 ${isShuffle ? "text-green-400" : "text-gray-500"}`}
                >
                    <Shuffle size={22} />
                </button>

                <button
                    onClick={() => dispatch(prevSong())}
                    className="text-white hover:scale-110 transition"
                >
                    <SkipBack size={28} fill="currentColor" />
                </button>

                {/* Main Play Button — sabse bada */}
                <button
                    onClick={() => dispatch(isPlaying ? pauseSong() : playSong())}
                    className="w-16 h-16 rounded-full bg-white flex items-center justify-center hover:scale-105 transition shadow-2xl shadow-white/20"
                >
                    {isPlaying
                        ? <Pause size={28} fill="black" />
                        : <Play size={28} fill="black" className="translate-x-0.5" />
                    }
                </button>

                <button
                    onClick={() => dispatch(nextSong())}
                    className="text-white hover:scale-110 transition"
                >
                    <SkipForward size={28} fill="currentColor" />
                </button>

                <button
                    onClick={() => dispatch(repeatSong())}
                    className={`transition hover:scale-110 ${isRepeat ? "text-green-400" : "text-gray-500"}`}
                >
                    <Repeat size={22} />
                </button>
            </div>

            {/* Volume */}
            <div className="w-full max-w-sm flex items-center gap-3">
                <Volume2 size={16} className="text-gray-500 shrink-0" />
                <div className="flex-1 h-1 bg-[#333] rounded-full cursor-pointer group">
                    <div className="w-[70%] h-full bg-gray-400 group-hover:bg-green-400 rounded-full transition-colors" />
                </div>
            </div>
        </div>
    )
}

export default SongDetailPage