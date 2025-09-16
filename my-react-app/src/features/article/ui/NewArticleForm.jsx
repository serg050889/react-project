import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addArticle } from "../../../entities/article/model/articleSlice";

const NewArticleForm = () => {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim() || !content.trim()) return;

        dispatch(addArticle({ title: title.trim(), content: content.trim() }));

        // очистка формы
        setTitle("");
        setContent("");
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginTop: 20 }}>
            <h3>📝 Додати нову статтю</h3>

            <input
                type="text"
                placeholder="Заголовок"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{ display: "block", width: "100%", maxWidth: 600, marginBottom: 8, padding: 8 }}
            />

            <textarea
                placeholder="Текст статті"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                style={{ display: "block", width: "100%", maxWidth: 600, height: 160, marginBottom: 8, padding: 8 }}
            />

            <button type="submit">Додати</button>
        </form>
    );
};

export default NewArticleForm;