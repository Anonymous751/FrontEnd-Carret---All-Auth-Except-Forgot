// src/controllers/admin.controller.js
import AdminService from "../services/admin.service.js";

class AdminController {
  static async listUsers(req, res) {
    try {
      const users = await AdminService.listUsers();
      res.status(200).json(users);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  static async listJobs(req, res) {
  try {
    const { page, limit, status } = req.query;
    const result = await AdminService.listJobs({ page, limit, status });
    res.status(200).json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

  static async listResumes(req, res) {
    try {
      const resumes = await AdminService.listResumes();
      res.status(200).json(resumes);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  static async listApplications(req, res) {
    try {
      const applications = await AdminService.listApplications();
      res.status(200).json(applications);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  static async deleteUser(req, res) {
    try {
      const result = await AdminService.deleteUser(req.params.id);
      res.status(200).json(result);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  static async deleteJob(req, res) {
    try {
      const result = await AdminService.deleteJob(req.params.id);
      res.status(200).json(result);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  static async deleteResume(req, res) {
    try {
      const result = await AdminService.deleteResume(req.params.id);
      res.status(200).json(result);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  static async deleteApplication(req, res) {
    try {
      const result = await AdminService.deleteApplication(req.params.id);
      res.status(200).json(result);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  static async getStats(req, res) {
    try {
      const stats = await AdminService.getStats();
      res.status(200).json(stats);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
}

export default AdminController;
