import axiosInstance from "../../../shared/api/axiosInstance";

const articleApi = {
    getAll: async () => {
        const res = await axiosInstance.get("/articles");
        return res.data;
    },
    getById: async (id) => {
        const res = await axiosInstance.get(`/articles/${id}`);
        return res.data;
    },
    create: async (article) => {
        const res = await axiosInstance.post("/articles", article);
        return res.data;
    },
    update: async ({ id, ...article }) => {
        const res = await axiosInstance.put(`/articles/${id}`, article);
        return res.data;
    },
    remove: async (id) => {
        await axiosInstance.delete(`/articles/${id}`);
        return id;
    },
};

export default articleApi;