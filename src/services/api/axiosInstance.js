import axios from "axios";
import { toast } from "react-toastify";

const API_URL = import.meta.env.VITE_HEALTHBRIDGE_API;

// Create axios instance
const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Request interceptor - attach token to all requests
axiosInstance.interceptors.request.use(
  (config) => {
    const token = document.cookie
      .split("; ")
      .find((row) => row.startsWith("token="))
      ?.split("=")[1];

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle errors globally
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      const { status } = error.response;

      // Handle token expiration
      if (status === 401 || status === 403) {
        // Clear cookies
        document.cookie.split(";").forEach((c) => {
          document.cookie = c
            .replace(/^ +/, "")
            .replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
        });

        // Show toast
        toast.error("Session expired. Please login again.");

        // Redirect to login
        setTimeout(() => {
          window.location.href = "/access";
        }, 1500);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
