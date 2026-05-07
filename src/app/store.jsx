import {configureStore} from "@reduxjs/toolkit"
import AuthReducer from "../features/Authslice"
import SongReducer from "../features/Songsclice"
const Store = configureStore({
    reducer : {
        auth : AuthReducer ,
        music : SongReducer,
    }
})

export default Store