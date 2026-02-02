import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { toast } from "react-toastify";

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { isAuthenticated, isLoading, role } = useAuth();

  // 🔔 Side effects go here
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast.error("Please login to access this page");
    }

    if (
      !isLoading &&
      isAuthenticated &&
      allowedRoles.length > 0 &&
      role &&
      !allowedRoles.includes(role)
    ) {
      toast.error("You don't have permission to access this page");
    }
  }, [isAuthenticated, isLoading, role, allowedRoles]);

  // ⏳ Loading
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // ❌ Not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/access" replace />;
  }

  // ⛔ Role not allowed (only check if role exists)
  if (allowedRoles.length > 0 && role && !allowedRoles.includes(role)) {
    return (
      <Navigate
        to={role === "patient" ? "/patient-dashboard" : "/doctor-dashboard"}
        replace
      />
    );
  }

  // ✅ Authorized
  return children;
};

export default ProtectedRoute;
