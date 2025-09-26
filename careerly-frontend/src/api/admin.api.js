// src/api/admin.api.js
import instance from "./axiosInterceptor.js"; // axios instance with baseURL + credentials

// ----------------------------
// Admin API calls
// ----------------------------

// Get all users
export const getUsers = async () => {
  return instance.get("/api/admin/users");
};

// Get all jobs with optional pagination & status
export const getJobs = async ({ page = 1, limit = 10, status = "" } = {}) => {
  return instance.get("/api/admin/jobs", {
    params: { page, limit, status },
  });
};

// Get all resumes
export const getResumes = async () => {
  return instance.get("/api/resumes");
};

// Get all applications
export const getApplications = async () => {
  return instance.get("/api/admin/applications");
};

// Delete a user
export const deleteUser = async (userId) => {
  return instance.delete(`/api/admin/users/${userId}`);
};

// Delete a job
export const deleteJob = async (jobId) => {
  return instance.delete(`/api/admin/jobs/${jobId}`);
};

// Delete a resume
export const deleteResume = async (resumeId) => {
  return instance.delete(`/api/admin/resumes/${resumeId}`);
};

// Delete an application
export const deleteApplication = async (applicationId) => {
  return instance.delete(`/api/admin/applications/${applicationId}`);
};

// Get dashboard stats (total users, jobs, resumes, applications)
export const getStats = async () => {
  return instance.get("/api/admin/stats");
};
