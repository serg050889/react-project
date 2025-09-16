import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import likeApi from "../api/likeApi";

export const toggleLike = createAsyncThunk("like/toggle", likeApi.toggle);

const likeSlice = createSlice({
    name: "like",
    initialState: { likes: {}, loading: false },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(toggleLike.pending, (s) => { s.loading = true; })
            .addCase(toggleLike.fulfilled, (s, a) => {
                const { articleId, likesCount, isLiked } = a.payload;
                s.likes[articleId] = { likesCount, isLiked };
                s.loading = false;
            });
    },
});

export default likeSlice.reducer;