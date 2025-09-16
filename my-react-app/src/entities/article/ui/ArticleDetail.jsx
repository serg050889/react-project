import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const ArticleDetail = () => {
    const { id } = useParams();
    const article = useSelector((state) =>
        state.articles.list.find((a) => a.id === Number(id))
    );

    if (!article) {
        return <p>Стаття не знайдена</p>;
    }

    return (
        <div>
            <h2>{article.title}</h2>
            <p>{article.content}</p>
        </div>
    );
};

export default ArticleDetail;