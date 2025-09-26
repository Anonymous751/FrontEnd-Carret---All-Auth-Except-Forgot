import Job from "../models/job.model.js";
import mongoose from "mongoose";

class JobService {
  // Create new job
  static async createJob(recruiterId, jobData) {
    const job = await Job.create({ ...jobData, recruiter: recruiterId });
    return job;
  }

  // Get all published jobs with optional filters
  static async listJobs(filters = {}, options = {}) {
    const query = { status: "published", ...filters };
    const jobs = await Job.find(query, null, options);
    return jobs;
  }

  // Get job by ID (public or recruiter)
  static async getJobById(id) {
    if (!mongoose.Types.ObjectId.isValid(id)) throw new Error("Invalid job ID");
    const job = await Job.findById(id).populate("recruiter", "name email");
    if (!job) throw new Error("Job not found");
    return job;
  }

static async getJobsByRecruiter(recruiterId) {
    return Job.find({ recruiter: recruiterId }).sort({ createdAt: -1 });
  }

  // Update job (only recruiter owner)
  static async updateJob(jobId, recruiterId, data) {
    const job = await Job.findOneAndUpdate(
      { _id: jobId, recruiter: recruiterId },
      data,
      { new: true }
    );
    if (!job) throw new Error("Job not found or unauthorized");
    return job;
  }

  // Delete job
  static async deleteJob(jobId, recruiterId) {
    const job = await Job.findOneAndDelete({ _id: jobId, recruiter: recruiterId });
    if (!job) throw new Error("Job not found or unauthorized");
    return job;
  }

  // Change status
  static async changeStatus(jobId, recruiterId, status) {
    const job = await Job.findOneAndUpdate(
      { _id: jobId, recruiter: recruiterId },
      { status },
      { new: true }
    );
    if (!job) throw new Error("Job not found or unauthorized");
    return job;
  }

  // Search jobs (advanced)
  static async searchJobs({ tags, salaryMin, salaryMax, employmentType, isRemote, text }) {
    const query = { status: "published" };

    if (tags?.length) query.tags = { $in: tags };
    if (employmentType) query.employmentType = employmentType;
    if (typeof isRemote === "boolean") query.isRemote = isRemote;
    if (salaryMin || salaryMax) query["salary.min"] = { $gte: salaryMin || 0 };
    if (salaryMax) query["salary.max"] = { $lte: salaryMax };

    if (text) query.$text = { $search: text };

    return Job.find(query).sort({ createdAt: -1 });
  }

  // List applicants (placeholder: you need Applicant model)
  static async listApplicants(jobId, recruiterId) {
    const job = await Job.findOne({ _id: jobId, recruiter: recruiterId });
    if (!job) throw new Error("Job not found or unauthorized");
    // Example: populate applicants if you have applicant ref
    // return await Applicant.find({ job: jobId });
    return []; // placeholder
  }
}

export default JobService;
