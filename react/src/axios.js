import axios from "axios";

const baseUrl = "http://laravel-react-survey.test";
const axiosClient = axios.create({
    baseURL: `${baseUrl}/api`,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
});

// Request interceptor
axiosClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("TOKEN");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    },
);

// Response interceptor
axiosClient.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response && error.response.status === 401) {
            // Only clear token and redirect if not a logout request
            const isLogoutRequest = error.config?.url?.includes("/logout");
            if (!isLogoutRequest) {
                localStorage.removeItem("TOKEN");
                window.location.href = "/login";
            }
        }
        return Promise.reject(error);
    },
);

export default axiosClient;
