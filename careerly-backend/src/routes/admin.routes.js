import express from "express";
import AdminController from "../controllers/admin.controller.js";
import { protect, restrictTo } from "../middlewares/auth.middleware.js";

const router = express.Router();

/**
 * Admin Routes
 * ------------
 * All routes are protected and accessible only by Admin users.
 * RBAC: admin
 */

// Apply protection & RBAC middleware globally for all admin routes
router.use(protect);
router.use(restrictTo("admin"));

// -----------------------------
// LIST ENTITIES
// -----------------------------

/**
 * @route   GET /api/admin/users
 * @desc    List all users
 * @access  Admin only
 */
router.get("/users", AdminController.listUsers);

/**
 * @route   GET /api/admin/jobs
 * @desc    List all jobs
 * @access  Admin only
 */
router.get("/jobs", AdminController.listJobs);

/**
 * @route   GET /api/admin/resumes
 * @desc    List all resumes
 * @access  Admin only
 */
router.get("/resumes", AdminController.listResumes);

/**
 * @route   GET /api/admin/applications
 * @desc    List all applications
 * @access  Admin only
 */
router.get("/applications", AdminController.listApplications);

// -----------------------------
// DELETE ENTITIES
// -----------------------------

/**
 * @route   DELETE /api/admin/user/:id
 * @desc    Delete any user
 * @access  Admin only
 */
router.delete("/users/:id", AdminController.deleteUser);

/**
 * @route   DELETE /api/admin/job/:id
 * @desc    Delete any job
 * @access  Admin only
 */
router.delete("/jobs/:id", AdminController.deleteJob);

/**
 * @route   DELETE /api/admin/resume/:id
 * @desc    Delete any resume
 * @access  Admin only
 */
router.delete("/resumes/:id", AdminController.deleteResume);

/**
 * @route   DELETE /api/admin/application/:id
 * @desc    Delete any application
 * @access  Admin only
 */
router.delete("/applications/:id", AdminController.deleteApplication);

// -----------------------------
// DASHBOARD / STATS
// -----------------------------

/**
 * @route   GET /api/admin/stats
 * @desc    SaaS dashboard stats: users, jobs, resumes, applications, subscriptions
 * @access  Admin only
 */
router.get("/stats", AdminController.getStats);

export default router;
