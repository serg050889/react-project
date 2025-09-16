import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleLike } from "../model/likeSlice";

const LikeButton = ({ articleId }) => {
    const dispatch = useDispatch();
    const likeInfo = useSelector((s) => s.like.likes[articleId]);

    const handleLike = () => {
        dispatch(toggleLike(articleId));
    };

    return (
        <button onClick={handleLike}>
            {likeInfo?.isLiked ? "❤️" : "🤍"} {likeInfo?.likesCount || 0}
        </button>
    );
};

export default LikeButton;