import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

const ReadArticlePage = () => {
    const { id } = useParams();
    const article = useSelector((state) =>
        state.articles.list.find((a) => a.id === Number(id))
    );

    if (!article) {
        return <h2>Стаття не знайдена ❌</h2>;
    }

    return (
        <div style={{ padding: "20px" }}>
            <h1>{article.title}</h1>
            <p>{article.content}</p>
        </div>
    );
};

export default ReadArticlePage;