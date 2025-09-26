// src/services/admin.service.js
import User from "../models/user.model.js";
import Job from "../models/job.model.js";
import Resume from "../models/resume.model.js";
import Application from "../models/application.model.js";

class AdminService {
  // --- List all entities ---
  static async listUsers() {
    return User.find().sort({ created_at: -1 });
  }

  static async listJobs({ page = 1, limit = 10, status }) {
  const query = {};
  if (status) query.status = status; // <-- apply filter

  const jobs = await Job.find(query)
    .sort({ created_at: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  const total = await Job.countDocuments(query);

  return {
    jobs,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      pages: Math.ceil(total / limit),
    },
  };
}

  static async listResumes() {
    return Resume.find().sort({ created_at: -1 });
  }

  static async listApplications() {
    return Application.find().sort({ appliedAt: -1 });
  }

  // --- Delete any entity ---
  static async deleteUser(userId) {
    const user = await User.findByIdAndDelete(userId);
    if (!user) throw new Error("User not found");
    return { message: "User deleted successfully" };
  }

  static async deleteJob(jobId) {
    const job = await Job.findByIdAndDelete(jobId);
    if (!job) throw new Error("Job not found");
    return { message: "Job deleted successfully" };
  }

  static async deleteResume(resumeId) {
    const resume = await Resume.findByIdAndDelete(resumeId);
    if (!resume) throw new Error("Resume not found");
    return { message: "Resume deleted successfully" };
  }

  static async deleteApplication(applicationId) {
    const application = await Application.findByIdAndDelete(applicationId);
    if (!application) throw new Error("Application not found");
    return { message: "Application deleted successfully" };
  }

  // --- SaaS dashboard stats ---
  static async getStats() {
    const userCount = await User.countDocuments();
    const jobCount = await Job.countDocuments();
    const resumeCount = await Resume.countDocuments();
    const applicationCount = await Application.countDocuments();

    return {
      users: userCount,
      jobs: jobCount,
      resumes: resumeCount,
      applications: applicationCount,
    };
  }
}

export default AdminService;
