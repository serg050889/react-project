import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import authApi from "../api/authApi";

export const loginUser = createAsyncThunk("auth/login", authApi.login);
export const registerUser = createAsyncThunk("auth/register", authApi.register);
export const logoutUser = createAsyncThunk("auth/logout", async () => {
    await authApi.logout();
    return null;
});

const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: null,
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (s) => { s.loading = true; s.error = null; })
            .addCase(loginUser.fulfilled, (s, a) => { s.user = a.payload.user; s.loading = false; })
            .addCase(loginUser.rejected, (s, a) => { s.error = a.error.message; s.loading = false; })

            .addCase(registerUser.fulfilled, (s, a) => { s.user = a.payload.user; })

            .addCase(logoutUser.fulfilled, (s) => { s.user = null; });
    },
});

export default authSlice.reducer;