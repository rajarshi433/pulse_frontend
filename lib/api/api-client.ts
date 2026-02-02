import axios from "axios";

export const apiClient = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1",
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true, // for cookies later
});

apiClient.interceptors.response.use(
    (res) => res,
    (error) => {
        const status = error.response?.status;

        console.error("API Error:", error.response?.data || error.message);

        // auto redirect if session expired
        if (status === 401 || status === 403) {
            window.location.href = "/login";
        }

        return Promise.reject(error);
    },
);
