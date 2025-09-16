import axiosInstance from "../../../shared/api/axiosInstance";

const likeApi = {
    toggle: async (articleId) => {
        const res = await axiosInstance.post(`/articles/${articleId}/like`);
        return res.data; // { articleId, likesCount, isLiked }
    },
};

export default likeApi;