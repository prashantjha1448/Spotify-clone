import { useMemo } from "react"
import SongCard from "../components/SongCard"
import Music from "../utils/Songs.json"
import { nanoid } from "nanoid"
import { useSong } from "../hooks/Songs"
import { useSelector } from "react-redux"

const Home = () => {
  const { user } = useSelector((state) => state.auth)
  const { handleplay } = useSong()

  // useMemo — har render pe naya ID nahi banega
  const songs = useMemo(() =>
    Music.map((elem) => ({ ...elem, id: nanoid() }))
  , [])

  const greeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return "Good morning"
    if (hour < 17) return "Good afternoon"
    return "Good evening"
  }

  return (
    <div className="space-y-8">

      {/* Greeting Section */}
      <div>
        <h1 className="text-white text-3xl font-bold">
          {greeting()}{user?.username ? `, ${user.username}` : ""} 👋
        </h1>
        <p className="text-gray-400 text-sm mt-1">Here's what's trending today</p>
      </div>

      {/* Quick Play — Top Row */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {songs.slice(0, 6).map((song) => (
          <button
            key={song.id}
            onClick={() => handleplay(song)}
            className="flex items-center gap-3 bg-white/5 hover:bg-white/10 rounded-lg overflow-hidden transition group"
          >
            <img
              src={song.thumbnail}
              alt={song.title}
              className="w-14 h-14 object-cover shrink-0"
            />
            <span className="text-white text-sm font-semibold truncate pr-3">{song.title}</span>
          </button>
        ))}
      </div>

      {/* All Songs Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white text-xl font-bold">All Songs</h2>
          <button className="text-gray-400 text-sm hover:text-white transition font-medium">
            Show all
          </button>
        </div>

        <div className="flex flex-wrap gap-4">
          {songs.map((song) => (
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
