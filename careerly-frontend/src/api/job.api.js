// src/api/job.api.js
import api from "./axiosInterceptor"; // <-- import the axios instance

// Get all published jobs
export const getJobs = async () => {
  try {
    const response = await api.get("/api/jobs"); // correct backend path
    return response.data; // Expecting an array of jobs
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

// Get single job details by ID
export const getJobById = async (id) => {
  try {
    const response = await api.get(`/api/jobs/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

export const getJobsByRecruiter = async (token) => {
  const response = await api.get("/api/jobs/recruiter", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};


// Search jobs with filters
export const searchJobs = async (queryParams) => {
  try {
    const response = await api.get("/api/jobs/search", { params: queryParams });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

// Create a new job (recruiter only)
export const createJob = async (jobData, token) => {
  try {
    const response = await api.post("/api/jobs", jobData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

// Update a job (recruiter only)
export const updateJob = async (id, jobData, token) => {
  try {
    const response = await api.put(`/api/jobs/${id}`, jobData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};

// Delete a job (recruiter only)
export const deleteJob = async (id, token) => {
  try {
    const response = await api.delete(`/api/jobs/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: error.message };
  }
};
