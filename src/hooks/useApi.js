import { useState } from "react";
import { toast } from "react-toastify";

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

      if (showSuccessToast) {
        const message =
          successMessage || result.message || "Operation successful";
        toast.success(message);
      }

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

      if (showErrorToast) {
        toast.error(errorMsg);
      }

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
