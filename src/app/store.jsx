import {configureStore} from "@reduxjs/toolkit"
import AuthReducer from "../features/Authslice"
const Store = configureStore({
    reducer : {
        auth : AuthReducer ,
    }
})

export default Store