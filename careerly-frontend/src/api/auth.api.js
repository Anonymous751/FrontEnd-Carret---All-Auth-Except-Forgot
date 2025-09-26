// src/api/auth.api.js
import instance from "./axiosInterceptor.js"; // axios instance with baseURL + credentials

// ----------------------------
// Auth API calls
// ----------------------------

// Register a new user
export const register = async (data) => {
  // data = { firstName, lastName, email, password, role, ... }
  return instance.post("/api/auth/register", data);
};

// Login user (backend sets HTTP-only cookie)
export const login = async ({ email, password }) => {
  return instance.post("/api/auth/login", { email, password });
};

// Logout user (backend clears cookie)
export const logout = async () => {
  return instance.post("/api/auth/logout");
};

// Get currently logged-in user profile
export const getMe = async () => {
  return instance.get("/api/users/me");
};

// Forgot password (send email/OTP)
export const forgotPassword = async (email) => {
  return instance.post("/api/auth/forgot-password", { email });
};

// Reset password using token
export const resetPassword = async (token, newPassword) => {
  return instance.post("/api/auth/reset-password", { token, password: newPassword });
};

// Verify email using OTP
export const verifyEmail = async ({ email, otp }) => {
  return instance.post("/api/auth/verify-email", { email, otp });
};
