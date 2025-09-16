import { configureStore } from "@reduxjs/toolkit";
import articleReducer from "../entities/article/model/articleSlice";
import userReducer from "../entities/user/model/userSlice";

export const store = configureStore({
    reducer: {
        articles: articleReducer,
        user: userReducer,
    },
});