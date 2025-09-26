import express from "express";
import ApplicationController from "../controllers/application.controller.js";
import { protect, restrictTo } from "../middlewares/auth.middleware.js";
import upload from "../config/multerGridFs.js";

const router = express.Router();

/**
 * Application Routes
 * -------------------
 * Role-Based Access Control (RBAC):
 * - seeker: job applicants
 * - recruiter: job poster / HR
 * - admin: super admin
 */

// -----------------------------
// CREATE / APPLY
// -----------------------------

/**
 * @route   POST /api/applications
 * @desc    Apply to a job with resume & cover letter
 * @access  Seeker only
 */
router.post(
  "/",
  protect,
  restrictTo("seeker"),
  upload.single("resume"), // expects field name "resume"
  ApplicationController.apply
);

// -----------------------------
// READ APPLICATIONS
// -----------------------------

/**
 * @route   GET /api/applications
 * @desc    List own applications
 * @access  Seeker only
 */
router.get("/", protect, restrictTo("seeker"), ApplicationController.listOwn);

/**
 * @route   GET /api/applications/:id
 * @desc    Get single application details
 * @access  Seeker / Recruiter
 */
router.get("/:id", protect, restrictTo("seeker", "recruiter"), ApplicationController.get);

/**
 * @route   GET /api/applications/job/:jobId
 * @desc    List all applicants for a specific job (with filters)
 * @access  Recruiter only
 */
router.get(
  "/job/:jobId",
  protect,
  restrictTo("recruiter"),
  ApplicationController.listApplicants
);

// -----------------------------
// UPDATE APPLICATION STATUS
// -----------------------------

/**
 * @route   PUT /api/applications/:id/status
 * @desc    Update application status: applied, shortlisted, rejected, hired
 * @access  Recruiter only
 */
router.put(
  "/:id/status",
  protect,
  restrictTo("recruiter"),
  ApplicationController.updateStatus
);

// -----------------------------
// DELETE APPLICATION
// -----------------------------

/**
 * @route   DELETE /api/applications/:id
 * @desc    Delete an application (seeker deletes own, admin can delete any)
 * @access  Seeker / Admin
 */
router.delete(
  "/:id",
  protect,
  restrictTo("seeker", "admin"),
  ApplicationController.delete
);

export default router;
