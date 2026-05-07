import { createSlice } from "@reduxjs/toolkit";
let SongSclice = createSlice({
    name : "songs",
    initialState : {
        currentSong : null,
        isPlaying : false,
    },
    reducers:{
        addSongs : (state, action)=>{
            state.currentSong = action.payload;
            state.isPlaying = true;
        },
        playSong : (state)=>{
            state.isPlaying = true
        },
        pauseSong : (state)=>{
             state.isPlaying = false
        },
        prevSong : ()=>{
        },
        nextSong : ()=>{},
       repeatSong : ()=> {},

    }
})

export let {addSongs , playSong ,pauseSong , prevSong , NextSong , repeatSong} = SongSclice.actions

export default SongSclice.reducer
