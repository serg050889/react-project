import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    list: [
        { id: 1, title: "Число Долі: як його знайти", content: "Короткий опис..." },
        { id: 2, title: "Нумерологія і характер", content: "Вплив дати народження..." },
        { id: 3, title: "Сумісність за числами", content: "Хто підходить вам..." },
    ],
};

const articleSlice = createSlice({
    name: "articles",
    initialState,
    reducers: {
        addArticle: (state, action) => {
            const newId = state.list.length ? Math.max(...state.list.map(a => a.id)) + 1 : 1;
            state.list.push({ id: newId, ...action.payload });
        },
        deleteArticle: (state, action) => {
            state.list = state.list.filter(article => article.id !== action.payload);
        },
    },
});

export const { addArticle, deleteArticle } = articleSlice.actions;
export default articleSlice.reducer;