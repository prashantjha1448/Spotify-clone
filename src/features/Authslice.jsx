import { createSlice } from "@reduxjs/toolkit";

const AuthSlice = createSlice({
    name : "Auth",
    initialState : {
        user : null,
        isAuthenticated : false,
        loading : false,
    },
    reducers :{
        loginSucess : (state , action) => {
            state.user = action.payload;
            state.isAuthenticated = true;
        },
        logOut : (state)=>{
            state.user = null,
            state.isAuthenticated = false
        },
        registerSuccess : (state , action)=>{
            state.user = action.payload;
            state.isAuthenticated = true;
        }
    }
})

export const {loginSucess ,logOut,registerSuccess} = AuthSlice.actions;
export default AuthSlice.reducer