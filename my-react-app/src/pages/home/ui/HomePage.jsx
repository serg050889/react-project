import React from "react";
import NewArticleForm from "../../../features/article/ui/NewArticleForm";
import ArticleList from "../../../entities/article/ui/ArticleList";

const HomePage = () => {
    return (
        <div
            style={{
                backgroundImage: "url('/images/home-bg.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                minHeight: "80vh",
                padding: "40px",
                color: "black",
            }}
        >
            <div

            >
                <h1>🌌 Ласкаво просимо до блогу з нумерології</h1>
                <p>Створіть свою першу статтю або перегляньте існуючі.</p>

                <NewArticleForm />
                <ArticleList />
            </div>
        </div>
    );
};

export default HomePage;