import axios from "axios";
import { toast } from "react-toastify";

const API_URL = import.meta.env.VITE_HEALTHBRIDGE_API;

console.log("🌐 API Base URL:", API_URL);

const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: 90000, // Increased to 90 seconds for Render cold starts
});

const getTokenFromCookies = () => {
  const token = document.cookie
    .split("; ")
    .find((row) => row.startsWith("token="))
    ?.split("=")[1];

  return token;
};

axiosInstance.interceptors.request.use(
  (config) => {
    const token = getTokenFromCookies();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log("🔑 Token attached to request:", config.url);
    } else {
      console.log("⚠️ No token found for request:", config.url);
    }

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

axiosInstance.interceptors.response.use(
  (response) => {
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
      code: error.code,
      status: error.response?.status,
      url: error.config?.url,
      data: error.response?.data,
    });

    if (error.response) {
      const { status, data } = error.response;
      const errorMessage = data?.message || data?.error || "An error occurred";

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
      console.error("❌ No response received:", error.request);

      // Check if it's a timeout
      if (error.code === "ECONNABORTED" || error.message?.includes("timeout")) {
        console.error("❌ Request timeout - server may be waking up");
        toast.error(
          "Request timeout. The server may be starting up. Please wait and try again.",
          { autoClose: 5000 },
        );
      } else {
        toast.error(
          "No response from server. Please check your internet connection.",
        );
      }
    } else {
      console.error("❌ Request setup error:", error.message);
      toast.error("Request failed. Please try again.");
    }

    return Promise.reject(error);
  },
);

const handleAuthenticationError = () => {
  const cookies = document.cookie.split(";");

  cookies.forEach((cookie) => {
    const name = cookie.split("=")[0].trim();
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  });

  console.log("🔒 Cookies cleared due to authentication error");

  toast.error("Session expired. Please login again.", {
    autoClose: 2000,
  });

  setTimeout(() => {
    console.log("🔄 Redirecting to login page...");
    window.location.href = "/access";
  }, 2000);
};

export default axiosInstance;
