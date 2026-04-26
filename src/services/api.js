import axios from "axios";
const api = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_ENV === "production"
      ? process.env.NEXT_PUBLIC_API_URL
      : "http://localhost:8080/v1",
  headers: {
    "Content-Type": "application/json",
  },
});
// Interceptors to handle requests and responses globally
api.interceptors.request.use(
  (config) => {
    // Modify config before request is sent, e.g., attach token
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error("Response error:", error.response.data);
      console.error("Response status:", error.response.status);
    } else if (error.request) {
      console.error("Request error:", error.request);
    } else {
      console.error("General error:", error.message);
    }
    return Promise.reject(error);
  }
);
export default api;
