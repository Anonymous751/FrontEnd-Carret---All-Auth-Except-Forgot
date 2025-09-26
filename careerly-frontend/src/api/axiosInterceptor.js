// src/api/axiosInterceptor.js
import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:1551",
  withCredentials: true, // send http-only cookies
});

// Optional: log errors globally
instance.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      console.warn("Unauthorized! Please login again.");
      // Optionally, you can set a global logout or redirect logic in AuthContext
    }
    return Promise.reject(err);
  }
);

export default instance;
