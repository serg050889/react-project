import axiosInstance from "../../../shared/api/axiosInstance";

const authApi = {
    login: async ({ email, password }) => {
        const res = await axiosInstance.post("/auth/login", { email, password });
        if (res.data.token) {
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("refreshToken", res.data.refreshToken);
        }
        return res.data;
    },
    register: async ({ username, email, password }) => {
        const res = await axiosInstance.post("/auth/register", { username, email, password });
        return res.data;
    },
    logout: async () => {
        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");
    },
};

export default authApi;