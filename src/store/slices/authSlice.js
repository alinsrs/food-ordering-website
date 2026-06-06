import { createSlice } from "@reduxjs/toolkit";

// This runs only ONCE when the app initializes
const getInitialAuth = () => {
    if (typeof window !== 'undefined') {
        return !!localStorage.getItem('token');
    }
    return false;
};

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        isAuthenticated: getInitialAuth(), // Initialize directly here!
    },
    reducers: {
        setIsAuthenticated: (state, action) => {
            state.isAuthenticated = action.payload;
        },
    },
})

export const {setIsAuthenticated, clearIsAuthenticated} = authSlice.actions;
export default authSlice.reducer;