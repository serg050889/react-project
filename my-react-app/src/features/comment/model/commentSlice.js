import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import commentApi from "../api/commentApi";

export const fetchComments = createAsyncThunk("comments/fetch", commentApi.getByArticle);
export const addComment = createAsyncThunk("comments/add", commentApi.create);
export const deleteComment = createAsyncThunk("comments/delete", commentApi.remove);

const commentSlice = createSlice({
    name: "comments",
    initialState: {
        list: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchComments.pending, (s) => { s.loading = true; })
            .addCase(fetchComments.fulfilled, (s, a) => { s.list = a.payload; s.loading = false; })
            .addCase(fetchComments.rejected, (s, a) => { s.error = a.error.message; s.loading = false; })

            .addCase(addComment.fulfilled, (s, a) => { s.list.push(a.payload); })
            .addCase(deleteComment.fulfilled, (s, a) => {
                s.list = s.list.filter((c) => c.id !== a.payload);
            });
    },
});

export default commentSlice.reducer;