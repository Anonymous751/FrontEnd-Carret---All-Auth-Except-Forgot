import express from "express";
import JobController from "../controllers/job.controller.js";
import { protect, restrictTo } from "../middlewares/auth.middleware.js";

const router = express.Router();

/**
 * Job Routes
 * -----------
 * Role-Based Access Control (RBAC):
 * - public: accessible by anyone
 * - auth: logged-in users
 * - recruiter: only recruiters
 */

// ------------------------------
// PUBLIC ROUTES
// ------------------------------
/**
 * @route   GET /api/jobs
 * @desc    List published jobs with search & filters
 * @access  Public
 */
router.get("/", JobController.listJobs);

/**
 * @route   GET /api/jobs/search
 * @desc    Advanced search with: tags, salary range, employmentType, isRemote, text search
 * @access  Public
 */
router.get("/search", JobController.searchJobs);

/**
 * @route   GET /api/jobs/:id
 * @desc    Get job details
 * @access  Public or Auth (if needed for private jobs)
 */
router.get("/:id", protect, JobController.getJob);


router.get("/recruiter", protect, JobController.getJobsByRecruiter);

// ------------------------------
// RECRUITER ROUTES
// ------------------------------
/**
 * @route   POST /api/jobs
 * @desc    Post a new job
 * @access  Recruiter only
 */
router.post("/", protect, restrictTo("recruiter"), JobController.createJob);

/**
 * @route   PUT /api/jobs/:id
 * @desc    Update a job (own)
 * @access  Recruiter only
 */
router.put("/:id", protect, restrictTo("recruiter"), JobController.updateJob);

/**
 * @route   DELETE /api/jobs/:id
 * @desc    Delete a job (own)
 * @access  Recruiter only
 */
router.delete("/:id", protect, restrictTo("recruiter"), JobController.deleteJob);

/**
 * @route   PUT /api/jobs/:id/status
 * @desc    Change job status (draft/published/closed)
 * @access  Recruiter only
 */
router.put("/:id/status", protect, restrictTo("recruiter"), JobController.changeStatus);

/**
 * @route   GET /api/jobs/:id/applications
 * @desc    List applicants for this job
 * @access  Recruiter only
 */
router.get("/:id/applications", protect, restrictTo("recruiter"), JobController.listApplicants);

export default router;
