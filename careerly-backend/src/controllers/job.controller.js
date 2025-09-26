import JobService from "../services/job.service.js";

class JobController {
  static async createJob(req, res) {
    try {
      const job = await JobService.createJob(req.user.id, req.body);
      res.status(201).json(job);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  static async listJobs(req, res) {
    try {
      const jobs = await JobService.listJobs(req.query);
      res.json(jobs);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  static async getJob(req, res) {
    try {
      const job = await JobService.getJobById(req.params.id);
      res.json(job);
    } catch (err) {
      res.status(404).json({ message: err.message });
    }
  }

  static async getJobsByRecruiter(req, res) {
    try {
      const jobs = await JobService.getJobsByRecruiter(req.user.id);
      res.json(jobs);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

  static async updateJob(req, res) {
    try {
      const job = await JobService.updateJob(req.params.id, req.user.id, req.body);
      res.json(job);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  static async deleteJob(req, res) {
    try {
      const job = await JobService.deleteJob(req.params.id, req.user.id);
      res.json({ message: "Job deleted", job });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  static async changeStatus(req, res) {
    try {
      const job = await JobService.changeStatus(req.params.id, req.user.id, req.body.status);
      res.json(job);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  static async searchJobs(req, res) {
    try {
      const jobs = await JobService.searchJobs(req.query);
      res.json(jobs);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  static async listApplicants(req, res) {
    try {
      const applicants = await JobService.listApplicants(req.params.id, req.user.id);
      res.json(applicants);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
}

export default JobController;
