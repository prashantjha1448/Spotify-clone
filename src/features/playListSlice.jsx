import { createSlice } from "@reduxjs/toolkit";
import { nanoid } from "nanoid";

// ─────────────────────────────────────────────
// localStorage Helpers
// Playlists page refresh ke baad bhi bachi rahe
// ─────────────────────────────────────────────

const loadPlaylists = () => {
    try {
        const saved = localStorage.getItem("spotify_playlists")
        return saved ? JSON.parse(saved) : []
    } catch {
        return []
    }
}

// Har playlist change ke baad localStorage update karo
const savePlaylists = (playlists) => {
    localStorage.setItem("spotify_playlists", JSON.stringify(playlists))
}

// ─────────────────────────────────────────────
const playListSlice = createSlice({
    name: "playListSlice",
    initialState: {
        playlists: loadPlaylists(), // ← localStorage se load karo
        playlistCount: loadPlaylists().length,
    },
    reducers: {

        // Nai playlist banao
        // action.payload = "playlist ka naam" (string)
        createPlaylist: (state, action) => {
            const newPlaylist = {
                id: nanoid(),                        // unique ID
                name: action.payload,                // user ne jo naam diya
                songs: [],                           // shuruat mein khali
                createdAt: new Date().toISOString(), // kab banai
            }
            state.playlists.push(newPlaylist)
            state.playlistCount += 1
            savePlaylists(state.playlists) // ← localStorage update
        },

        // Playlist delete karo
        // action.payload = playlist ka id
        deletePlaylist: (state, action) => {
            state.playlists = state.playlists.filter(
                (pl) => pl.id !== action.payload
            )
            state.playlistCount -= 1
            savePlaylists(state.playlists) // ← localStorage update
        },

        // Playlist mein song add karo
        // action.payload = { playlistId: "...", song: {...} }
        addSongToPlaylist: (state, action) => {
            const { playlistId, song } = action.payload

            // Pehle wo playlist dhundo
            const playlist = state.playlists.find(pl => pl.id === playlistId)

            if (playlist) {
                // Same song dobara add mat karo
                const alreadyExists = playlist.songs.some(s => s.id === song.id)
                if (!alreadyExists) {
                    playlist.songs.push(song)
                    savePlaylists(state.playlists) // ← localStorage update
                }
            }
        },

        // Playlist se song hatao
        // action.payload = { playlistId: "...", songId: "..." }
        removeSongFromPlaylist: (state, action) => {
            const { playlistId, songId } = action.payload
            const playlist = state.playlists.find(pl => pl.id === playlistId)

            if (playlist) {
                playlist.songs = playlist.songs.filter(s => s.id !== songId)
                savePlaylists(state.playlists) // ← localStorage update
            }
        },
    }
})

export const {
    createPlaylist,
    deletePlaylist,
    addSongToPlaylist,
    removeSongFromPlaylist
} = playListSlice.actions

export default playListSlice.reducer