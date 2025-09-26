// src/context/AuthContext.jsx
import { createContext, useState, useEffect, useContext } from "react";
import * as authAPI from "../api/auth.api.js"; // login, register, logout functions
import { useRole } from "./RoleContext.jsx";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { setRole } = useRole(); // access role setter from RoleContext

  // Check if user is logged in on app load
  useEffect(() => {
    const checkUser = async () => {
      try {
        const res = await authAPI.getMe(); // GET /api/user/me
        setUser(res.data);
        setRole(res.data.role);
      } catch (err) {
        setUser(null);
        setRole(null);
      } finally {
        setLoading(false);
      }
    };

    checkUser();
  }, []);

  

  const register = async (data) => {
    try {
      await authAPI.register(data); // register new user
      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || err.message };
    }
  };

  const logout = async () => {
    try {
      await authAPI.logout(); // backend clears http-only cookie
      setUser(null);
      setRole(null);
    } catch (err) {
      console.error(err);
    }
  };

// AuthContext.jsx
const login = async (email, password) => {
  try {
    // 1. Send login request (cookie is set by backend)
    await authAPI.login({ email, password });

    // 2. Fetch user profile
    const res = await authAPI.getMe();
    if (!res?.data) throw new Error("Failed to fetch user data");

    setUser(res.data);
    setRole(res.data.role);

    return { success: true, user: res.data };
  } catch (err) {
    console.error(err);
    return {
      success: false,
      message: err.response?.data?.message || err.message || "Something went wrong",
    };
  }
};

  return (
    <AuthContext.Provider value={{ user, loading, login, register, setUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook for easy usage
export const useAuth = () => useContext(AuthContext);
