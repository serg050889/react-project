import React from "react";
import ArticleList from "../../../../entities/article/ui/ArticleList";

const ArticlesPage = () => {
    return (
        <div
            style={{
                backgroundImage: "url('/images/articles-bg.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                minHeight: "80vh",
                padding: "40px",
                color: "white",
            }}
        >
            <ArticleList />
        </div>
    );
};

export default ArticlesPage;