import axios from "axios";
import { toast } from "react-toastify";

const API_URL = import.meta.env.VITE_HEALTHBRIDGE_API;

console.log("🌐 API Base URL:", API_URL);

// Create axios instance
const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: 30000, // 30 seconds timeout
});

// Helper function to get token from cookies
const getTokenFromCookies = () => {
  const token = document.cookie
    .split("; ")
    .find((row) => row.startsWith("token="))
    ?.split("=")[1];

  return token;
};

// Request interceptor - attach token to all requests
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getTokenFromCookies();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log("🔑 Token attached to request:", config.url);
    } else {
      console.log("⚠️ No token found for request:", config.url);
    }

    // Log request details for debugging
    console.log("📤 API Request:", {
      method: config.method?.toUpperCase(),
      url: config.url,
      hasToken: !!token,
      data: config.data,
      params: config.params,
    });

    return config;
  },
  (error) => {
    console.error("❌ Request interceptor error:", error);
    return Promise.reject(error);
  },
);

// Response interceptor - handle errors globally
axiosInstance.interceptors.response.use(
  (response) => {
    // Log successful responses
    console.log("📥 API Response:", {
      status: response.status,
      url: response.config.url,
      data: response.data,
    });

    return response;
  },
  (error) => {
    console.error("❌ API Error:", {
      message: error.message,
      status: error.response?.status,
      url: error.config?.url,
      data: error.response?.data,
    });

    if (error.response) {
      const { status, data } = error.response;
      const errorMessage = data?.message || data?.error || "An error occurred";

      // Handle specific status codes
      switch (status) {
        case 400:
          console.error("❌ Bad Request (400):", errorMessage);
          toast.error(errorMessage);
          break;

        case 401:
          console.error("❌ Unauthorized (401):", errorMessage);
          handleAuthenticationError();
          break;

        case 403:
          console.error("❌ Forbidden (403):", errorMessage);
          handleAuthenticationError();
          break;

        case 404:
          console.error("❌ Not Found (404):", errorMessage);
          toast.error(errorMessage || "Resource not found");
          break;

        case 409:
          console.error("❌ Conflict (409):", errorMessage);
          toast.error(errorMessage || "Conflict occurred");
          break;

        case 500:
          console.error("❌ Server Error (500):", errorMessage);
          toast.error("Server error. Please try again later.");
          break;

        case 503:
          console.error("❌ Service Unavailable (503):", errorMessage);
          toast.error(
            "Service temporarily unavailable. Please try again later.",
          );
          break;

        default:
          console.error(`❌ Error ${status}:`, errorMessage);
          toast.error(errorMessage);
      }
    } else if (error.request) {
      // Request was made but no response received
      console.error("❌ No response received:", error.request);
      toast.error(
        "No response from server. Please check your internet connection.",
      );
    } else {
      // Something happened in setting up the request
      console.error("❌ Request setup error:", error.message);
      toast.error("Request failed. Please try again.");
    }

    return Promise.reject(error);
  },
);

// Handle authentication errors
const handleAuthenticationError = () => {
  // Clear all cookies
  const cookies = document.cookie.split(";");

  cookies.forEach((cookie) => {
    const name = cookie.split("=")[0].trim();
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  });

  console.log("🔐 Cookies cleared due to authentication error");

  // Show toast notification
  toast.error("Session expired. Please login again.", {
    autoClose: 2000,
  });

  // Redirect to login after a short delay
  setTimeout(() => {
    console.log("🔄 Redirecting to login page...");
    window.location.href = "/access";
  }, 2000);
};

export default axiosInstance;
