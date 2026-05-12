import { useMemo, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import SongCard from "../components/SongCard"
import Music from "../utils/Songs.json"
import { nanoid } from "nanoid"
import { setSongs, addSongs } from "../features/Songsclice"  

const Home = () => {
    const user = useSelector((state) => state.auth.user)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const songs = useMemo(() =>
        Music.map((elem) => ({ ...elem, id: nanoid() }))
    , [])

    useEffect(() => {
        dispatch(setSongs(songs))
    }, [])

   
    const handleplay = (song, index) => {
        dispatch(addSongs({ song, index }))
        navigate("/player")
    }

    const greeting = () => {
        const hour = new Date().getHours()
        if (hour < 12) return "Good morning"
        if (hour < 17) return "Good afternoon"
        return "Good evening"
    }



    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-white text-3xl font-bold">
                    {greeting()}{user?.username ? `, ${user.username}` : ""} 👋
                </h1>
                <p className="text-gray-400 text-sm mt-1">Here's what's trending today</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                {songs.slice(0, 6).map((song, index) => (
                    <button
                        key={song.id}
                        onClick={() => handleplay(song, index)}
                        className="flex items-center gap-3 bg-white/5 hover:bg-white/10 rounded-lg overflow-hidden transition group"
                    >
                        <img src={song.thumbnail} alt={song.title} className="w-14 h-14 object-cover shrink-0" />
                        <span className="text-white text-sm font-semibold truncate pr-3">{song.title}</span>
                    </button>
                ))}
            </div>

            <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-white text-xl font-bold">All Songs</h2>
                </div>
                <div className="flex flex-wrap gap-4">
                    {songs.map((song, index) => (
                        <SongCard
                            key={song.id}
                            song={song}
                           handlePlay={handleplay}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Home