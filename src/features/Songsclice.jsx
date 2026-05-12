import { createSlice } from "@reduxjs/toolkit";

let SongSlice = createSlice({
    name: "songs",
    initialState: {
        songs: [],
        currentSong: null,
        currentIndex: 0,
        isPlaying: false,
        isRepeat: false,
        isShuffle: false,
        currentTime: 0,       // ← seek bar ke liye: abhi kitne second pe hai
        duration: 0,          // ← total song kitne seconds ka hai
        seekRequested: null,  // ← jab user seek kare: us second pe jump karo
    },
    reducers: {

        setSongs: (state, action) => {
            state.songs = action.payload
        },

        addSongs: (state, action) => {
            state.currentSong = action.payload.song
            state.currentIndex = action.payload.index
            state.isPlaying = true
            state.currentTime = 0     // ← naya song = time reset
            state.seekRequested = null
        },

        playSong: (state) => { state.isPlaying = true },
        pauseSong: (state) => { state.isPlaying = false },

        nextSong: (state) => {
            const total = state.songs.length
            if (state.isShuffle) {
                let r
                do { r = Math.floor(Math.random() * total) }
                while (r === state.currentIndex)
                state.currentIndex = r
            } else {
                state.currentIndex = state.currentIndex < total - 1
                    ? state.currentIndex + 1
                    : 0
            }
            state.currentSong = state.songs[state.currentIndex]
            state.isPlaying = true
            state.currentTime = 0
        },

        prevSong: (state) => {
            state.currentIndex = state.currentIndex > 0
                ? state.currentIndex - 1
                : state.songs.length - 1
            state.currentSong = state.songs[state.currentIndex]
            state.isPlaying = true
            state.currentTime = 0
        },

        repeatSong: (state) => { state.isRepeat = !state.isRepeat },
        shuffleSong: (state) => { state.isShuffle = !state.isShuffle },

        // ← Ye hook update karta hai — audio chal raha hai toh time track karo
        setCurrentTime: (state, action) => {
            state.currentTime = action.payload
        },

        // ← Total duration set karo — song load hone pe
        setDuration: (state, action) => {
            state.duration = action.payload
        },

        // ← User ne seek bar click kiya — is second pe jump karo
        seekTo: (state, action) => {
            state.seekRequested = action.payload
            state.currentTime = action.payload
        },
    }
})

export let {
    setSongs, addSongs, playSong, pauseSong,
    nextSong, prevSong, repeatSong, shuffleSong,
    setCurrentTime, setDuration, seekTo
} = SongSlice.actions

export default SongSlice.reducer