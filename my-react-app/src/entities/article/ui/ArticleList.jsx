import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { deleteArticle } from "../model/articleSlice";
import ConfirmModal from "../../../shared/ui/ConfirmModal";

const ArticleList = () => {
    const articles = useSelector((state) => state.articles.list);
    const dispatch = useDispatch();

    const [selectedId, setSelectedId] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = (id) => {
        setSelectedId(id);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setSelectedId(null);
        setIsModalOpen(false);
    };

    const handleConfirmDelete = () => {
        if (selectedId) {
            dispatch(deleteArticle(selectedId));
        }
        closeModal();
    };

    return (
        <div>
            <h2>📚 Список статей</h2>
            {articles.length === 0 ? (
                <p>Статей пока нема. Додайте першуcd my-react-app!</p>
            ) : (
                <ul>
                    {articles.map((article) => (
                        <li key={article.id} style={{ marginBottom: "10px" }}>
                            <Link to={`/articles/${article.id}`}>{article.title}</Link>
                            <button
                                onClick={() => openModal(article.id)}
                                style={{
                                    marginLeft: "10px",
                                    color: "white",
                                    background: "red",
                                    border: "none",
                                    padding: "5px 10px",
                                    cursor: "pointer",
                                }}
                            >
                                ❌
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            <ConfirmModal
                isOpen={isModalOpen}
                onClose={closeModal}
                onConfirm={handleConfirmDelete}
                message="❗ Ви впевнені, що хочете видалити цю статтю?"
            />
        </div>
    );
};

export default ArticleList;