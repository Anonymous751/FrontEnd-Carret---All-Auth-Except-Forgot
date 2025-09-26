// src/controllers/application.controller.js
import ApplicationService from "../services/application.service.js";

class ApplicationController {
  // Apply to a job
  static async apply(req, res) {
  try {
    const { jobId, coverLetter, message, expectedSalary, portfolioUrl } = req.body;
    const resumeUrl = req.file?.path; // multer file upload

    const application = await ApplicationService.applyToJob({
      seekerId: req.user.id,
      jobId,
      resumeUrl,
      coverLetter,
      message,          // new
      expectedSalary,   // new
      portfolioUrl,     // new
    });

    res.status(201).json(application);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}
  // List own applications
  static async listOwn(req, res) {
    try {
      const applications = await ApplicationService.listOwnApplications(
        req.user.id
      );
      res.status(200).json(applications);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  // Get single application
  static async get(req, res) {
    try {
      const application = await ApplicationService.getApplication(
        req.params.id
      );
      res.status(200).json(application);
    } catch (err) {
      res.status(404).json({ message: err.message });
    }
  }

  // Update status
  static async updateStatus(req, res) {
    try {
      const { status } = req.body;
      const application = await ApplicationService.updateStatus(
        req.params.id,
        status
      );
      res.status(200).json(application);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  // Delete application
  static async delete(req, res) {
    try {
      const result = await ApplicationService.deleteApplication(req.params.id);
      res.status(200).json(result);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  // List applicants for a job
  static async listApplicants(req, res) {
    try {
      const filters = req.query; // optional filters like status
      const applications = await ApplicationService.listApplicantsForJob(
        req.params.jobId,
        filters
      );
      res.status(200).json(applications);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
}

export default ApplicationController;
