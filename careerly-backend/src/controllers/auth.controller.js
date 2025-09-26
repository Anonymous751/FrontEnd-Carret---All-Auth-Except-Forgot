// src/controllers/auth.controller.js

import AuthService from "../services/auth.service.js";

/**
 * AuthController
 * ---------------
 * Handles all authentication-related API endpoints:
 * - User registration
 * - OTP verification
 * - Login
 * - Forgot password (OTP)
 * - Reset password
 * - Logout
 */
class AuthController {
  // -----------------------------
  // REGISTER USER
  // -----------------------------
  /**
   * @desc Register a new user
   * @route POST /api/auth/register
   * @access Public
   */
  static async register(req, res, next) {
    try {
      const { user, otp } = await AuthService.registerUser(req.body);

      res.status(201).json({
        success: true,
        message: "User registered successfully",
        user,
        otp, // ⚠️ keep only for dev/testing, remove in prod
      });
    } catch (err) {
      next(err);
    }
  }

  // -----------------------------
  // VERIFY OTP
  // -----------------------------
  /**
   * @desc Verify user OTP
   * @route POST /api/auth/verify-otp
   * @access Public
   */
  static async verifyEmail(req, res, next) {
    try {
      const { email, otp } = req.body;
      await AuthService.verifyOTP(email, otp);

      res.status(200).json({
        success: true,
        message: "OTP verified. You can now login.",
      });
    } catch (err) {
      next(err);
    }
  }

  // -----------------------------
  // LOGIN USER
  // -----------------------------
  /**
   * @desc Login user and return JWT token
   * @route POST /api/auth/login
   * @access Public
   */
  static async login(req, res) {
    try {
      const token = await AuthService.loginUser(req.body);

      // Save token in httpOnly cookie
      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production", // only send on https in prod
        sameSite: "lax", // allow cross-site from frontend
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      res.status(200).json({
        success: true,
        message: "Login successful",
        token,
      });
    } catch (err) {
      res.status(400).json({
        success: false,
        message: err.message,
      });
    }
  }

  // -----------------------------
  // FORGOT PASSWORD (GENERATE OTP)
  // -----------------------------
  /**
   * @desc Generate OTP for password reset
   * @route POST /api/auth/forgot-password
   * @access Public
   */
  static async forgotPassword(req, res, next) {
    try {
      const otp = await AuthService.forgotPassword(req.body.email);

      res.status(200).json({
        success: true,
        message: "Password reset OTP sent successfully",
        otp, // included for dev/testing
      });
    } catch (err) {
      res.status(400).json({
        success: false,
        message: err.message,
      });
    }
  }

  // -----------------------------
  // RESET PASSWORD
  // -----------------------------
  /**
   * @desc Reset user password using OTP
   * @route POST /api/auth/reset-password
   * @access Public
   */
  static async resetPassword(req, res, next) {
    try {
      const { email, otp, newPassword } = req.body;
      await AuthService.resetPassword(email, otp, newPassword);

      res.status(200).json({
        success: true,
        message: "Password reset successfully",
      });
    } catch (err) {
      res.status(400).json({
        success: false,
        message: err.message,
      });
    }
  }

  // -----------------------------
  // LOGOUT USER
  // -----------------------------
  /**
   * @desc Logout user
   * @route POST /api/auth/logout
   * @access Private (JWT required)
   */
  static async logout(req, res, next) {
    try {
      // req.user.id comes from auth middleware (JWT verification)
      await AuthService.logoutUser(req.user.id);

      res.status(200).json({
        success: true,
        message: "Logout successful",
      });
    } catch (err) {
      res.status(400).json({
        success: false,
        message: err.message,
      });
    }
  }
}

export default AuthController;
