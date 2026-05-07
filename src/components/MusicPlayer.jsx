import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, Shuffle, Repeat, VolumeX } from "lucide-react"
import { useSelector, useDispatch } from "react-redux"
import { playSong, pauseSong } from "../features/Songsclice"
import { useState } from "react"

const MusicPlayer = () => {
  const { currentSong, isPlaying } = useSelector((state) => state.music)
  const dispatch = useDispatch()
  const [volume, setVolume] = useState(70)
  const [liked, setLiked] = useState(false)
  const [muted, setMuted] = useState(false)

  return (
    <div className="h-20 shrink-0 bg-[#0a0a0a] border-t border-white/5 px-4 flex items-center justify-between gap-4">

      {/* LEFT — Song Info */}
      <div className="flex items-center gap-3 w-[28%] min-w-0">
        {currentSong ? (
          <>
            <div className="relative shrink-0">
              <img
                src={currentSong.thumbnail}
                alt={currentSong.title}
                className="w-13 h-13 w-14 h-14 rounded-lg object-cover shadow-lg shadow-black/50"
              />
              {isPlaying && (
                <div className="absolute inset-0 rounded-lg border border-green-500/40 animate-pulse" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-white text-sm font-semibold truncate hover:underline cursor-pointer">
                {currentSong.title}
              </p>
              <p className="text-gray-400 text-xs truncate hover:text-white cursor-pointer transition">
                {currentSong.artist}
              </p>
            </div>

            <button
              onClick={() => setLiked(!liked)}
              className="shrink-0 transition-transform hover:scale-110"
            >
              <Heart
                size={16}
                className={liked ? "text-green-400 fill-green-400" : "text-gray-500 hover:text-white"}
              />
            </button>
          </>
        ) : (
          <div className="flex items-center gap-3 opacity-40">
            <div className="w-14 h-14 rounded-lg bg-[#1a1a1a] flex items-center justify-center">
              <span className="text-gray-600 text-xl">🎵</span>
            </div>
            <div>
              <p className="text-gray-400 text-sm">No song playing</p>
              <p className="text-gray-600 text-xs">Pick a song</p>
            </div>
          </div>
        )}
      </div>

      {/* CENTER — Controls */}
      <div className="flex flex-col items-center gap-2 flex-1 max-w-md">
        
        {/* Buttons */}
        <div className="flex items-center gap-5">
          <button className="text-gray-500 hover:text-white transition">
            <Shuffle size={16} />
          </button>

          <button className="text-gray-400 hover:text-white transition hover:scale-105">
            <SkipBack size={20} fill="currentColor" />
          </button>

          {/* Play/Pause */}
          <button
            onClick={() => dispatch(isPlaying ? pauseSong() : playSong())}
            disabled={!currentSong}
            className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition disabled:opacity-30 disabled:cursor-not-allowed shadow-lg shadow-white/20"
          >
            {isPlaying
              ? <Pause size={18} fill="black" />
              : <Play size={18} fill="black" className="translate-x-0.5" />
            }
          </button>

          <button className="text-gray-400 hover:text-white transition hover:scale-105">
            <SkipForward size={20} fill="currentColor" />
          </button>

          <button className="text-gray-500 hover:text-white transition">
            <Repeat size={16} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-2 w-full">
          <span className="text-gray-500 text-[10px] w-6 text-right">0:00</span>

          <div className="flex-1 h-1 bg-[#333] rounded-full overflow-hidden cursor-pointer group">
            <div className="w-[30%] h-full bg-gray-400 group-hover:bg-green-400 rounded-full transition-colors relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white rounded-full opacity-0 group-hover:opacity-100 translate-x-1/2 transition shadow-md" />
            </div>
          </div>

          <span className="text-gray-500 text-[10px] w-6">
            {currentSong?.duration || "0:00"}
          </span>
        </div>
      </div>

      {/* RIGHT — Volume */}
      <div className="flex items-center justify-end gap-3 w-[28%]">
        <button
          onClick={() => setMuted(!muted)}
          className="text-gray-400 hover:text-white transition"
        >
          {muted || volume === 0
            ? <VolumeX size={18} />
            : <Volume2 size={18} />
          }
        </button>

        <div className="flex items-center gap-2 group w-28">
          <div className="flex-1 h-1 bg-[#333] rounded-full overflow-hidden cursor-pointer">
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
