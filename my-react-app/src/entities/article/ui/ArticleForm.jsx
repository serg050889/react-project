import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createArticle, updateArticle, fetchArticle } from "../model/articleSlice";
import { useNavigate, useParams } from "react-router-dom";
import Input from "../../../shared/ui/Input";
import Button from "../../../shared/ui/Button";

const ArticleForm = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { current } = useSelector((s) => s.articles);

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    useEffect(() => {
        if (id) {
            dispatch(fetchArticle(id));
        }
    }, [id, dispatch]);

    useEffect(() => {
        if (current && id) {
            setTitle(current.title);
            setContent(current.content);
        }
    }, [current, id]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (id) {
            dispatch(updateArticle({ id, title, content }));
        } else {
            dispatch(createArticle({ title, content }));
        }
        navigate("/");
    };

    return (
        <form onSubmit={handleSubmit}>
            <Input label="Назва" value={title} onChange={(e) => setTitle(e.target.value)} />
            <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Текст статті..." />
            <Button type="submit">{id ? "Оновити" : "Створити"}</Button>
        </form>
    );
};

export default ArticleForm;