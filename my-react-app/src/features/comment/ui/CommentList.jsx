import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchComments, deleteComment } from "../model/commentSlice";
import Loader from "../../../shared/ui/Loader";
import Button from "../../../shared/ui/Button";

const CommentList = ({ articleId }) => {
    const dispatch = useDispatch();
    const { list, loading } = useSelector((s) => s.comments);

    useEffect(() => {
        dispatch(fetchComments(articleId));
    }, [articleId, dispatch]);

    if (loading) return <Loader />;

    return (
        <div>
            <h3>Коментарі</h3>
            {list.length === 0 ? (
                <p>Ще немає коментарів.</p>
            ) : (
                <ul>
                    {list.map((c) => (
                        <li key={c.id}>
                            <b>{c.author.username}</b>: {c.text}
                            <Button variant="secondary" onClick={() => dispatch(deleteComment({ articleId, id: c.id }))}>
                                Видалити
                            </Button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default CommentList;