import React, { createContext, useContext, useState, useEffect } from "react";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [cookies, setCookie, removeCookie] = useCookies([
    "userId",
    "userName",
    "userEmail",
    "token",
    "authStatus",
    "auth_role",
  ]);

  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check authentication status on mount
  useEffect(() => {
    const checkAuth = () => {
      if (cookies.authStatus === "loggedIn" && cookies.token) {
        setUser({
          id: cookies.userId,
          name: cookies.userName,
          email: cookies.userEmail,
        });
        setRole(cookies.auth_role);
        setIsAuthenticated(true);
      } else {
        setUser(null);
        setRole(null);
        setIsAuthenticated(false);
      }
      setIsLoading(false);
    };

    checkAuth();
  }, [cookies]);

  // Login function
  const login = (userData, userRole, token) => {
    setCookie("authStatus", "loggedIn", { path: "/" });
    setCookie("auth_role", userRole, { path: "/" });
    setCookie("userId", userData.id, { path: "/" });
    setCookie("userName", userData.name, { path: "/" });
    setCookie("userEmail", userData.email, { path: "/" });
    setCookie("token", token, { path: "/" });

    setUser({
      id: userData.id,
      name: userData.name,
      email: userData.email,
    });
    setRole(userRole);
    setIsAuthenticated(true);

    toast.success(`Welcome back, ${userData.name}!`);

    // Navigate based on role
    if (userRole === "patient") {
      navigate("/patient-dashboard");
    } else if (userRole === "doctor") {
      navigate("/doctor-dashboard");
    }
  };

  // Logout function
  const logout = () => {
    // Remove all cookies
    removeCookie("authStatus", { path: "/" });
    removeCookie("auth_role", { path: "/" });
    removeCookie("userId", { path: "/" });
    removeCookie("userName", { path: "/" });
    removeCookie("userEmail", { path: "/" });
    removeCookie("token", { path: "/" });

    setUser(null);
    setRole(null);
    setIsAuthenticated(false);

    toast.info("You have been logged out");
    navigate("/");
  };

  // Update user info
  const updateUser = (userData) => {
    setUser((prev) => ({ ...prev, ...userData }));
    if (userData.name) {
      setCookie("userName", userData.name, { path: "/" });
    }
    if (userData.email) {
      setCookie("userEmail", userData.email, { path: "/" });
    }
  };

  const value = {
    user,
    role,
    isAuthenticated,
    isLoading,
    login,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
