import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "http://localhost:5000/api", // змініть на свій бекенд
    headers: { "Content-Type": "application/json" },
});

// Додаємо токен у кожен запит
axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Оновлення токена при 401
axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (error.response?.status === 401) {
            try {
                const refreshToken = localStorage.getItem("refreshToken");
                if (refreshToken) {
                    const res = await axios.post("http://localhost:5000/api/auth/refresh", {
                        refreshToken,
                    });
                    const newToken = res.data.token;

                    localStorage.setItem("token", newToken);
                    error.config.headers.Authorization = `Bearer ${newToken}`;
                    return axiosInstance(error.config);
                }
            } catch (err) {
                localStorage.removeItem("token");
                localStorage.removeItem("refreshToken");
                window.location.href = "/login"; // редирект на логін
            }
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;