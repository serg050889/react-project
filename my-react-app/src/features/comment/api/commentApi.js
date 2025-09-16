import axiosInstance from "../../../shared/api/axiosInstance";

const commentApi = {
    getByArticle: async (articleId) => {
        const res = await axiosInstance.get(`/articles/${articleId}/comments`);
        return res.data;
    },
    create: async ({ articleId, text }) => {
        const res = await axiosInstance.post(`/articles/${articleId}/comments`, { text });
        return res.data;
    },
    remove: async ({ articleId, id }) => {
        await axiosInstance.delete(`/articles/${articleId}/comments/${id}`);
        return id;
    },
};

export default commentApi;