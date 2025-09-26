// src/services/application.service.js
import Application from "../models/application.model.js";
import Job from "../models/job.model.js";
// import User from "../models/user.model.js";

class ApplicationService {
  // Apply to a job
static async applyToJob({ seekerId, jobId, resumeUrl, coverLetter, message, expectedSalary, portfolioUrl }) {
  const job = await Job.findById(jobId);
  if (!job) throw new Error("Job not found");

  const application = await Application.create({
    seeker: seekerId,
    job: jobId,
    resume: resumeUrl,
    coverLetter,
    message,          // new
    expectedSalary,   // new
    portfolioUrl,     // new
    status: "applied",
  });

  return application;
}


  // List applications for the current seeker
  static async listOwnApplications(seekerId) {
    return Application.find({ seeker: seekerId }).populate("job");
  }

  // Get a single application (role-based)
  static async getApplication(applicationId) {
    const application = await Application.findById(applicationId)
      .populate("job")
      .populate("seeker", "firstName lastName email");
    if (!application) throw new Error("Application not found");
    return application;
  }

  // Update application status (recruiter only)
  static async updateStatus(applicationId, status) {
    const application = await Application.findById(applicationId);
    if (!application) throw new Error("Application not found");
    application.status = status;
    await application.save();
    return application;
  }

  // Delete application (seeker or admin)
  static async deleteApplication(applicationId) {
    const application = await Application.findById(applicationId);
    if (!application) throw new Error("Application not found");
    await application.deleteOne();
    return { message: "Application deleted successfully" };
  }

  // List all applicants for a job (recruiter)
  static async listApplicantsForJob(jobId, filters = {}) {
    const applications = await Application.find({ job: jobId, ...filters })
      .populate("seeker", "firstName lastName email")
      .populate("job");
    return applications;
  }
}

export default ApplicationService;
