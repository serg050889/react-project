import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addComment } from "../model/commentSlice";
import Input from "../../../shared/ui/Input";
import Button from "../../../shared/ui/Button";

const CommentForm = ({ articleId }) => {
    const [text, setText] = useState("");
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            dispatch(addComment({ articleId, text }));
            setText("");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Напишіть коментар..." />
            <Button type="submit">Додати</Button>
        </form>
    );
};

export default CommentForm;