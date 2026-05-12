import { createSlice } from "@reduxjs/toolkit";

// ─────────────────────────────────────────────
// localStorage Helper Functions
// App band hone ke baad bhi user logged in rahe
// ─────────────────────────────────────────────

// localStorage se user data padhna (app start hone pe)
const loadUserFromStorage = () => {
    try {
        const saved = localStorage.getItem("spotify_user")
        return saved ? JSON.parse(saved) : null
    } catch {
        return null // parsing fail ho toh null return karo
    }
}

// localStorage mein user data save karna (login/register pe)
const saveUserToStorage = (user) => {
    localStorage.setItem("spotify_user", JSON.stringify(user))
}

// localStorage se user data hatana (logout pe)
const removeUserFromStorage = () => {
    localStorage.removeItem("spotify_user")
}

// ─────────────────────────────────────────────
// Initial State
// App load hone pe localStorage check karo
// Agar user pehle se logged in tha → seedha andar
// ─────────────────────────────────────────────
const savedUser = loadUserFromStorage()

const AuthSlice = createSlice({
    name: "Auth",
    initialState: {
        user: savedUser,                    // localStorage se load
        isAuthenticated: !!savedUser,       // user hai toh true, nahi toh false
        loading: false,
    },
    reducers: {

        // Login hone pe — user data store aur localStorage dono mein save
        loginSuccess: (state, action) => {
            state.user = action.payload
            state.isAuthenticated = true
            saveUserToStorage(action.payload) // ← refresh ke baad bhi rahe
        },

        // Register hone pe — same kaam
        registerSuccess: (state, action) => {
            state.user = action.payload
            state.isAuthenticated = true
            saveUserToStorage(action.payload) // ← localStorage mein save
        },

        // Logout — store aur localStorage dono saaf karo
        logOut: (state) => {
            state.user = null
            state.isAuthenticated = false
            removeUserFromStorage() // ← localStorage se bhi hatao
        },
    }
})

export const { loginSuccess, logOut, registerSuccess } = AuthSlice.actions
export default AuthSlice.reducer