import {configureStore} from "@reduxjs/toolkit"
import AuthReducer from "../features/Authslice"
import SongReducer from "../features/Songsclice"
import playlistReducer from "../features/playListSlice"
const Store = configureStore({
    reducer : {
        auth : AuthReducer ,
        music : SongReducer,
        playlist: playlistReducer,
    }
})

export default Store