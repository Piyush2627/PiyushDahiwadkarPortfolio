import axios from "axios";

// Configure a base axios instance with standard headers and interceptors
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Optionally add interceptors
api.interceptors.request.use(
  (config) => {
    // e.g. attach tokens here
    return config;
  },
  (error) => Promise.reject(error),
);

export default api;
