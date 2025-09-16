import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: null, // { id, username, email }
    isAuth: false,
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        login: (state, action) => {
            // action.payload = { username, password }
            state.user = {
                id: 1,
                username: action.payload.username,
                email: action.payload.username + "@example.com",
            };
            state.isAuth = true;
        },
        register: (state, action) => {
            // action.payload = { username, email, password }
            state.user = {
                id: 2,
                username: action.payload.username,
                email: action.payload.email,
            };
            state.isAuth = true;
        },
        logout: (state) => {
            state.user = null;
            state.isAuth = false;
        },
    },
});

export const { login, register, logout } = userSlice.actions;
export default userSlice.reducer;