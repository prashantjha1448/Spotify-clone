import { useSelector, useDispatch } from "react-redux"
import { addSongs } from "../features/Songsclice"
import { Music2 } from "lucide-react"

const Queue = () => {
    const { songs, currentSong, currentIndex, isPlaying } = useSelector((state) => state.music)
    const dispatch = useDispatch()

    
    const upNext = songs.slice(currentIndex + 1)
    
    const played = songs.slice(0, currentIndex)

    return (
        <aside className="w-64 bg-[#111111] rounded-xl p-4 hidden xl:flex flex-col gap-4 overflow-hidden">
            <h3 className="text-white font-bold text-sm tracking-widest uppercase opacity-60 shrink-0">
                Queue
            </h3>

           
            {!currentSong ? (
                <div className="flex-1 flex flex-col items-center justify-center gap-2">
                    <Music2 size={28} className="text-gray-700" />
                    <p className="text-gray-600 text-xs text-center">Play a song to see your queue</p>
                </div>
            ) : (
                <div className="flex-1 overflow-auto scrollbar-hide flex flex-col gap-4">

                    
                    <div>
                        <p className="text-green-400 text-[10px] font-semibold uppercase tracking-widest mb-2">
                            Now Playing
                        </p>
                        <div className="flex items-center gap-3 bg-white/5 rounded-lg p-2">
                            <img
                                src={currentSong.thumbnail}
                                alt={currentSong.title}
                                className="w-10 h-10 rounded-md object-cover shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                                <p className="text-green-400 text-xs font-semibold truncate">{currentSong.title}</p>
                                <p className="text-gray-500 text-[10px] truncate">{currentSong.artist}</p>
                            </div>
                            
                            {isPlaying && (
                                <div className="flex items-end gap-0.5 h-4 shrink-0">
                                    <span className="w-0.5 bg-green-400 rounded-full animate-bounce" style={{ height: "40%", animationDelay: "0ms" }} />
                                    <span className="w-0.5 bg-green-400 rounded-full animate-bounce" style={{ height: "70%", animationDelay: "150ms" }} />
                                    <span className="w-0.5 bg-green-400 rounded-full animate-bounce" style={{ height: "50%", animationDelay: "300ms" }} />
                                </div>
                            )}
                        </div>
                    </div>

                    
                    {upNext.length > 0 && (
                        <div>
                            <p className="text-gray-500 text-[10px] font-semibold uppercase tracking-widest mb-2">
                                Up Next
                            </p>
                            <div className="flex flex-col gap-1">
                                {upNext.map((song, i) => (
                                    <button
                                        key={song.id}
                                        onClick={() => dispatch(addSongs({ song, index: currentIndex + 1 + i }))}
                                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition group text-left w-full"
                                    >
                                        <img
                                            src={song.thumbnail}
                                            alt={song.title}
                                            className="w-9 h-9 rounded-md object-cover shrink-0 opacity-70 group-hover:opacity-100 transition"
                                        />
                                        <div className="min-w-0 flex-1">
                                            <p className="text-gray-300 text-xs font-medium truncate group-hover:text-white transition">
                                                {song.title}
                                            </p>
                                            <p className="text-gray-600 text-[10px] truncate">{song.artist}</p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    
                    {played.length > 0 && (
                        <div>
                            <p className="text-gray-600 text-[10px] font-semibold uppercase tracking-widest mb-2">
                                History
                            </p>
                            <div className="flex flex-col gap-1">
                                {played.map((song, i) => (
                                    <button
                                        key={song.id}
                                        onClick={() => dispatch(addSongs({ song, index: i }))}
                                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition group text-left w-full opacity-40 hover:opacity-70"
                                    >
                                        <img
                                            src={song.thumbnail}
                                            alt={song.title}
                                            className="w-9 h-9 rounded-md object-cover shrink-0"
                                        />
                                        <div className="min-w-0 flex-1">
                                            <p className="text-gray-400 text-xs font-medium truncate group-hover:text-white transition">
                                                {song.title}
                                            </p>
                                            <p className="text-gray-600 text-[10px] truncate">{song.artist}</p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </aside>
    )
}

export default Queue