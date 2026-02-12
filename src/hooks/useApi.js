import { useState } from "react";
import { toast } from "react-toastify";

/**
 * Custom hook for handling API calls with loading states and toast notifications
 * @param {Function} apiFunction - The API function to call
 * @param {Object} options - Configuration options
 * @returns {Object} - { data, loading, error, execute }
 */
const useApi = (apiFunction, options = {}) => {
  const {
    successMessage = null,
    errorMessage = null,
    showSuccessToast = true,
    showErrorToast = true,
    onSuccess = null,
    onError = null,
  } = options;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = async (...args) => {
    setLoading(true);
    setError(null);

    try {
      const result = await apiFunction(...args);
      setData(result);

      // Show success toast
      if (showSuccessToast) {
        const message =
          successMessage || result.message || "Operation successful";
        toast.success(message);
      }

      // Call success callback
      if (onSuccess) {
        onSuccess(result);
      }

      return result;
    } catch (err) {
      const errorMsg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        errorMessage ||
        "An error occurred";

      setError(errorMsg);

      // Show error toast
      if (showErrorToast) {
        toast.error(errorMsg);
      }

      // Call error callback
      if (onError) {
        onError(err);
      }

      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, execute };
};

export default useApi;
