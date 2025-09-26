// src/routes/auth.routes.js

import express from "express";
import AuthController from "../controllers/auth.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

/**
 * Auth Routes
 * ------------
 * Defines all authentication-related API endpoints:
 * - Registration
 * - Email/OTP verification
 * - Login
 * - Forgot & reset password
 * - Logout
 *
 * Access Levels:
 * - Public: Anyone can access
 * - Auth: Requires valid JWT
 */

const router = express.Router();

// -----------------------------
// PUBLIC ROUTES (no JWT required)
// -----------------------------

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user (seeker or recruiter) and generate OTP
 * @access  Public
 */
router.post("/register", AuthController.register);

/**
 * @route   POST /api/auth/login
 * @desc    Authenticate user and return JWT token
 * @access  Public
 */
router.post("/login", AuthController.login);

/**
 * @route   POST /api/auth/forgot-password
 * @desc    Generate OTP for password reset
 * @access  Public
 */
router.post("/forgot-password", AuthController.forgotPassword);

/**
 * @route   POST /api/auth/reset-password
 * @desc    Reset password using OTP
 * @access  Public
 */
router.post("/reset-password", AuthController.resetPassword);

// -----------------------------
// AUTHENTICATED ROUTES (JWT required)
// -----------------------------

/**
 * @route   POST /api/auth/verify-email
 * @desc    Verify user email using OTP
 * @access  Auth (JWT required)
 */
router.post("/verify-email",  AuthController.verifyEmail);

/**
 * @route   POST /api/auth/logout
 * @desc    Logout user and invalidate token (stateless JWT)
 * @access  Auth (JWT required)
 */
router.post("/logout", protect, AuthController.logout);

export default router;
