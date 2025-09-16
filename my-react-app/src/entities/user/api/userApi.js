import axiosInstance from "../../../shared/api/axiosInstance";

const userApi = {
    getProfile: async () => {
        const res = await axiosInstance.get("/user/profile");
        return res.data;
    },
    update: async (data) => {
        const res = await axiosInstance.put("/user/profile", data);
        return res.data;
    },
};

export default userApi;