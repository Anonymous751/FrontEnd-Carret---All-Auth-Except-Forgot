// src/routes/user.routes.js

import express from "express";
import UserController from "../controllers/user.controller.js";
import { protect, restrictTo } from "../middlewares/auth.middleware.js";

const router = express.Router();

/**
 * User Routes
 * ------------
 * Role-Based Access:
 * - auth: any logged-in user (seeker/recruiter/admin)
 * - admin: admin only
 */

// -----------------------------
// AUTHENTICATED USER ROUTES
// -----------------------------

/**
 * @route   GET /api/user/me
 * @desc    Get own profile
 * @access  Auth (any logged-in user)
 */
router.get("/me", protect, restrictTo("seeker", "recruiter", "admin"), UserController.getMe);

/**
 * @route   PUT /api/user/me
 * @desc    Update own profile
 * @access  Auth (any logged-in user)
 */
router.put("/me", protect, restrictTo("seeker", "recruiter", "admin"), UserController.updateMe);

/**
 * @route   PUT /api/user/me/change-password
 * @desc    Change own password
 * @access  Auth (any logged-in user)
 */
router.put(
  "/me/change-password",
  protect,
  restrictTo("seeker", "recruiter", "admin"),
  UserController.changeMyPassword
);

// -----------------------------
// ADMIN-ONLY ROUTES
// -----------------------------

/**
 * @route   GET /api/user/:id
 * @desc    Get any user's profile by ID
 * @access  Admin only
 */
router.get("/:id", protect, restrictTo("admin"), UserController.getUser);

/**
 * @route   GET /api/users
 * @desc    List users with filters, pagination, role-based
 * @access  Admin only
 */
router.get("/", protect, restrictTo("admin"), UserController.listUsers);

/**
 * @route   DELETE /api/user/:id
 * @desc    Delete a user by ID
 * @access  Admin only
 */
router.delete("/:id", protect, restrictTo("admin"), UserController.deleteUser);

// -----------------------------
// RESUME ROUTES
// -----------------------------

/**
 * @route   GET /api/user/:id/resumes
 * @desc    List resumes of a user
 * @access  Auth (user themselves) or Admin/Recruiter
 */
router.get(
  "/:id/resumes",
  protect,
  restrictTo("seeker", "recruiter", "admin"),
  UserController.listResumes
);

export default router;
