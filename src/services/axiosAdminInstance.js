import axios from "axios";

// Create an Axios instance
const axiosAdminInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL, // Use environment variables for API base URL
  timeout: 10000, // Set a timeout for requests (optional)
  headers: {
    "Content-Type": "application/json",
  },
});

// Add request interceptor to include authentication tokens or other custom behavior
axiosAdminInstance.interceptors.request.use(
  (config) => {
    // If you have an authentication token, you can attach it to the request
    const token = localStorage.getItem("x-admin-token"); // Example for token-based auth
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    // Handle errors before the request is sent
    return Promise.reject(error);
  }
);

// Add response interceptor for centralizing error handling
axiosAdminInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle common response errors globally
    if (error.response) {
      // Example: Handle 401 Unauthorized
      if (error.response.status === 401) {
      }
    }
    return Promise.reject(error);
  }
);

export default axiosAdminInstance;
