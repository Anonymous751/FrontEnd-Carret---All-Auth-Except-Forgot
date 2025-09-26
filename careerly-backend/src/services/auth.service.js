// src/services/auth.service.js

import User from "../models/user.model.js";
import { hashPassword, comparePassword } from "../utils/bcrypt.js";
import { generateToken } from "../utils/jwt.js";
import {
  generateOTP,
  generateOTPExpiry,
 } from "../utils/otp.js";

/**
 * AuthService
 * Handles authentication-related operations:
 * - User registration
 * - OTP verification
 * - Login
 * - Forgot Password (OTP)
 * - Reset password
 * - Logout
 */
class AuthService {
  // -----------------------------
  // REGISTER USER
  // -----------------------------
  static async registerUser(data) {
  const {
    firstName,
    lastName,
    email,
    password,
    role = "seeker", // default seeker
    bio,
    location,
    phone,
    avatarId,
    skills,
    socials,
    subscription,
  } = data;

  // ❌ Prevent "admin" role during registration
  if (role === "admin") {
    throw new Error("Admin account cannot be created via registration");
  }

  // Check if email already exists
  const exists = await User.findOne({ email });
  if (exists) throw new Error("Email already exists");

  // Hash password
  const hashedPassword = await hashPassword(password);

  // Generate OTP for verification
  const otp = generateOTP();
  const otpExpiry = generateOTPExpiry();

  // Create new user
  const user = await User.create({
    firstName,
    lastName,
    email,
    password: hashedPassword,
    role, // will only ever be seeker or recruiter
    bio: bio || "",
    location: location || {},
    phone,
    avatarId,
    skills: skills || [],
    socials: socials || {},
    subscription: subscription || { tier: "free" },
    otp,
    otpExpiresAt: otpExpiry,
    isVerified: false,
  });

  return { user, otp }; // return OTP for dev/testing
}


  // -----------------------------
  // VERIFY OTP
  // -----------------------------
  static async verifyOTP(email, otp) {
    const user = await User.findOne({ email });
    if (!user) throw new Error("User not found");

    // Validate OTP
    if (user.otp !== otp) throw new Error("Invalid OTP");
    if (user.otpExpiresAt < new Date()) throw new Error("OTP expired");

    // Mark user as verified
    user.isVerified = true;
    user.otp = null;
    user.otpExpiresAt = null;
    await user.save();

    return true;
  }

  // -----------------------------
  // LOGIN USER
  // -----------------------------
  // -----------------------------
// LOGIN USER
// -----------------------------
  static async loginUser({ email, password }) {
    const user = await User.findOne({ email });
    if (!user) throw new Error("Invalid credentials");

    // Skip OTP check for admin
    if (user.role !== "admin" && !user.isVerified) {
      throw new Error("User not verified. Please verify OTP first.");
    }

    // Compare password
    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) throw new Error("Invalid credentials");

    // Generate JWT token
    const token = generateToken({ id: user._id, role: user.role });
    return token;
  }

  // -----------------------------
  // FORGOT PASSWORD (Generate OTP)
  // -----------------------------
  static async forgotPassword(email) {
    const user = await User.findOne({ email });
    if (!user) throw new Error("User not found");

    // Generate OTP as string
    const otp = generateOTP();
    const otpExpires = generateOTPExpiry(); // default 10 min expiry

    user.otp = otp;
    user.otpExpiresAt = otpExpires;
    await user.save();

    return otp; // return string OTP for dev/testing
  }

  // -----------------------------
  // RESET PASSWORD
  // -----------------------------
  static async resetPassword(email, otp, newPassword) {
    const user = await User.findOne({ email });
    if (!user) throw new Error("User not found");

    // Validate OTP and expiry
    if (!user.otp || user.otp !== otp) {
      throw new Error("Invalid OTP");
    }
    if (user.otpExpiresAt < new Date()) {
      throw new Error("OTP expired");
    }

    // Update password
    user.password = await hashPassword(newPassword);

    // Clear OTP and reset tokens
    user.otp = undefined;
    user.otpExpiresAt = undefined;
    user.otpResetToken = undefined;
    user.otpResetExpiresAt = undefined;

    await user.save();
    return true;
  }

  // -----------------------------
  // LOGOUT USER
  // -----------------------------
  /**
   * Logout user (stateless JWT)
   * @param {string} userId
   * @returns {Promise<boolean>}
   */
  static async logoutUser(userId) {
    // For stateless JWT, we just return true
    // Optional: implement token blacklist for real logout
    const user = await User.findById(userId);
    if (!user) throw new Error("User not found");
    return true;
  }
}

export default AuthService;
