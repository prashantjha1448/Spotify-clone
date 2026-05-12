import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, Shuffle, Repeat, VolumeX, Maximize2 } from "lucide-react"
import { useSelector, useDispatch } from "react-redux"
import { playSong, pauseSong, nextSong, prevSong, repeatSong, shuffleSong, seekTo } from "../features/Songsclice"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import AddToPlaylist from "./AddToPlaylist" 


const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return "0:00"
    const m = Math.floor(seconds / 60)
    const s = Math.floor(seconds % 60).toString().padStart(2, "0")
    return `${m}:${s}`
}


const MusicPlayer = () => {
   
    const { currentSong, isPlaying, isRepeat, isShuffle, currentTime, duration } = useSelector((state) => state.music)
    const dispatch = useDispatch()
    const navigate = useNavigate()


    const [volume, setVolume] = useState(70)
    const [liked, setLiked] = useState(false)
    const [muted, setMuted] = useState(false)


    const progress = duration > 0 ? (currentTime / duration) * 100 : 0


    const handleSeek = (e) => {
        const bar = e.currentTarget
        const rect = bar.getBoundingClientRect()
        const clickX = e.clientX - rect.left
        const percentage = clickX / rect.width
        const newTime = percentage * duration
        dispatch(seekTo(newTime)) 
    }

    return (
        <div className="h-20 shrink-0 bg-[#0a0a0a] border-t border-white/5 px-4 flex items-center justify-between gap-4">

  
            <div className="flex items-center gap-3 w-[28%] min-w-0">
                {currentSong ? (
                    <>
                  
                        <div
                            className="relative shrink-0 cursor-pointer group"
                            onClick={() => navigate("/player")}
                        >
                            <img
                                src={currentSong.thumbnail}
                                alt={currentSong.title}
                                className="w-14 h-14 rounded-lg object-cover shadow-lg"
                            />
                           
                            {isPlaying && (
                                <div className="absolute inset-0 rounded-lg border border-green-500/40 animate-pulse" />
                            )}
                            
                            <div className="absolute inset-0 bg-black/50 rounded-lg opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                                <Maximize2 size={16} className="text-white" />
                            </div>
                        </div>

                        {/* Title + Artist */}
                        <div className="min-w-0 flex-1">
                            <p
                                className="text-white text-sm font-semibold truncate hover:underline cursor-pointer"
                                onClick={() => navigate("/player")}
                            >
                                {currentSong.title}
                            </p>
                            <p className="text-gray-400 text-xs truncate">{currentSong.artist}</p>

                            
                            <div className="mt-0.5">
                                <AddToPlaylist song={currentSong} position="top" />
                            </div>
                        </div>

                        {/* Like button */}
                        <button
                            onClick={() => setLiked(!liked)}
                            className="shrink-0 transition-transform hover:scale-110"
                        >
                            <Heart size={16} className={liked ? "text-green-400 fill-green-400" : "text-gray-500 hover:text-white"} />
                        </button>
                    </>
                ) : (
                    
                    <div className="flex items-center gap-3 opacity-40">
                        <div className="w-14 h-14 rounded-lg bg-[#1a1a1a] flex items-center justify-center">
                            <span className="text-2xl">🎵</span>
                        </div>
                        <div>
                            <p className="text-gray-400 text-sm">No song playing</p>
                            <p className="text-gray-600 text-xs">Pick a song</p>
                        </div>
                    </div>
                )}
            </div>

            {/* ── CENTER: Controls + Seek Bar ── */}
            <div className="flex flex-col items-center gap-2 flex-1 max-w-md">

                {/* Control Buttons */}
                <div className="flex items-center gap-5">

                    {/* Shuffle — green jab on */}
                    <button
                        onClick={() => dispatch(shuffleSong())}
                        className={`transition hover:scale-105 ${isShuffle ? "text-green-400" : "text-gray-500 hover:text-white"}`}
                    >
                        <Shuffle size={16} />
                    </button>

                    {/* Previous Song */}
                    <button
                        onClick={() => dispatch(prevSong())}
                        disabled={!currentSong}
                        className="text-gray-400 hover:text-white transition hover:scale-105 disabled:opacity-30"
                    >
                        <SkipBack size={20} fill="currentColor" />
                    </button>

                    {/* Play / Pause — main button */}
                    <button
                        onClick={() => dispatch(isPlaying ? pauseSong() : playSong())}
                        disabled={!currentSong}
                        className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition disabled:opacity-30 disabled:cursor-not-allowed shadow-lg"
                    >
                        {isPlaying
                            ? <Pause size={18} fill="black" />
                            : <Play size={18} fill="black" className="translate-x-0.5" />
                        }
                    </button>

                    {/* Next Song */}
                    <button
                        onClick={() => dispatch(nextSong())}
                        disabled={!currentSong}
                        className="text-gray-400 hover:text-white transition hover:scale-105 disabled:opacity-30"
                    >
                        <SkipForward size={20} fill="currentColor" />
                    </button>

                    {/* Repeat — green jab on */}
                    <button
                        onClick={() => dispatch(repeatSong())}
                        className={`transition hover:scale-105 ${isRepeat ? "text-green-400" : "text-gray-500 hover:text-white"}`}
                    >
                        <Repeat size={16} />
                    </button>
                </div>

                
                <div className="flex items-center gap-2 w-full">
                    {/* Current time */}
                    <span className="text-gray-500 text-[10px] w-8 text-right">
                        {formatTime(currentTime)}
                    </span>

                    
                    <div
                        className="flex-1 h-1 bg-[#333] rounded-full cursor-pointer group relative"
                        onClick={handleSeek}
                    >
                        
                        <div
                            className="h-full bg-gray-400 group-hover:bg-green-400 rounded-full transition-colors relative"
                            style={{ width: `${progress}%` }}
                        >
                            {/* Draggable dot — hover pe dikhta hai */}
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 translate-x-1/2 transition shadow-md" />
                        </div>
                    </div>

                    {/* Total duration */}
                    <span className="text-gray-500 text-[10px] w-8">
                        {formatTime(duration)}
                    </span>
                </div>
            </div>

            {/* ── RIGHT: Volume Control ── */}
            <div className="flex items-center justify-end gap-3 w-[28%]">

                {/* Mute toggle */}
                <button
                    onClick={() => setMuted(!muted)}
                    className="text-gray-400 hover:text-white transition"
                >
                    {muted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>

                {/* Volume bar — click karke volume set karo */}
                <div
                    className="flex items-center gap-2 group w-28 cursor-pointer"
                    onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect()
                        const pct = Math.round(((e.clientX - rect.left) / rect.width) * 100)
                        setVolume(Math.min(100, Math.max(0, pct)))
                        setMuted(false)
                    }}
                >
                    <div className="flex-1 h-1 bg-[#333] rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gray-400 group-hover:bg-green-400 rounded-full transition-colors"
                            style={{ width: `${muted ? 0 : volume}%` }}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MusicPlayer