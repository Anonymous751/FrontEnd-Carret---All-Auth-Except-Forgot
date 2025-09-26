// src/routes/resume.routes.js

import express from "express";
import ResumeController from "../controllers/resume.controller.js";
import { protect, restrictTo } from "../middlewares/auth.middleware.js";
import upload from "../config/multerGridFs.js";

const router = express.Router();

/**
 * Resume Routes
 * -------------
 * Role-Based Access Control (RBAC):
 * - public: accessible to everyone
 * - auth: any logged-in user
 * - seeker: only seekers
 * - recruiter: only recruiters
 * - admin: only admins
 */

// ==============================
// CREATE / UPDATE / DELETE (Seeker Only)
// ==============================

/**
 * @route   POST /api/resumes
 * @desc    Create a new resume
 * @access  Seeker only
 */
router.post("/", protect, restrictTo("seeker"), ResumeController.create);

/**
 * @route   PUT /api/resumes/:id
 * @desc    Update a resume by ID
 * @access  Seeker only (owner)
 */
router.put("/:id", protect, restrictTo("seeker"), ResumeController.update);

/**
 * @route   DELETE /api/resumes/:id
 * @desc    Delete a resume by ID
 * @access  Seeker only (owner)
 */
router.delete("/:id", protect, restrictTo("seeker"), ResumeController.delete);

// ==============================
// LIST / VIEW RESUMES
// ==============================

/**
 * @route   GET /api/resumes
 * @desc    List resumes
 * @access  Seeker/Recruiter/Admin
 *          - Seeker: own resumes
 *          - Recruiter/Admin: filtered list
 */
router.get("/", protect, restrictTo("seeker", "recruiter", "admin"), ResumeController.list);

/**
 * @route   GET /api/resumes/public
 * @desc    List public resumes with search & filters
 * @access  Public
 */
router.get("/public", ResumeController.list);

/**
 * @route   GET /api/resumes/:id
 * @desc    Get single resume by ID
 * @access  Auth (owner or allowed role)
 */
router.get("/:id", protect, restrictTo("seeker", "recruiter", "admin"), ResumeController.get);

// ==============================
// FILE UPLOAD / DOWNLOAD
// ==============================

/**
 * @route   POST /api/resumes/:id/upload
 * @desc    Upload a file (PDF/Image) to a resume
 * @access  Seeker only (owner)
 */
router.post("/:id/upload", protect, restrictTo("seeker"), upload.single("file"), ResumeController.uploadFile);

/**
 * @route   GET /api/resumes/:id/download/:fileId
 * @desc    Download a specific file from a resume
 * @access  Auth (owner, recruiter, admin)
 */
router.get("/:id/download/:fileId", protect, restrictTo("seeker", "recruiter", "admin"), ResumeController.downloadFile);

/**
 * @route   POST /api/resumes/:id/upload-photo
 * @desc    Upload a preview photo to a resume
 * @access  Seeker only (owner)
 */
router.post("/:id/upload-photo", protect, restrictTo("seeker"), upload.single("photo"), ResumeController.uploadPhoto);

/**
 * @route   GET /api/resumes/:id/get-photo
 * @desc    Get uploaded preview photo for a resume
 * @access  Auth (owner, recruiter, admin)
 */
router.get("/:id/get-photo", protect, restrictTo("seeker", "recruiter", "admin"), ResumeController.getPhoto);

export default router;
