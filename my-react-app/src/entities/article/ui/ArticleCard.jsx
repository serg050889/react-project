import React from "react";
import { Link } from "react-router-dom";

const ArticleCard = ({ article }) => (
    <div className="article-card">
        <h2>
            <Link to={`/article/${article.id}`}>{article.title}</Link>
        </h2>
        <p>{article.excerpt}</p>
    </div>
);

export default ArticleCard;