// src/services/user.service.js
import User from "../models/user.model.js";
import { hashPassword, comparePassword } from "../utils/bcrypt.js";
import Resume from "../models/resume.model.js";



export default class UserServices {
  static async getMyProfile(userId) {
    const user = await User.findById(userId).select("-password");
    if (!user) throw new Error("User not found");
    return user;
  }

  static async updateMyProfile(userId, updateData) {
    const user = await User.findByIdAndUpdate(userId, updateData, {
      new: true,
      runValidators: true,
      select: "-password",
    });
    if (!user) throw new Error("User not found");
    return user;
  }

  static async changePassword(userId, oldPassword, newPassword) {
    const user = await User.findById(userId);
    if (!user) throw new Error("User not found");

    const isMatch = await comparePassword(oldPassword, user.password);
    if (!isMatch) throw new Error("Old password is incorrect");

    user.password = await hashPassword(newPassword);
    await user.save();
    return { message: "Password updated successfully" };
  }

  static async getUserById(id) {
    const user = await User.findById(id).select("-password");
    if (!user) throw new Error("User not found");
    return user;
  }

  static async listUsers(filters = {}, page = 1, limit = 10) {
    const users = await User.find(filters)
      .select("-password")
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });
    const total = await User.countDocuments(filters);

    return { total, page, limit, users };
  }

  static async deleteUser(id) {
    const user = await User.findByIdAndDelete(id);
    if (!user) throw new Error("User not found");
    return { message: "User deleted successfully" };
  }

  static async listUserResumes(userId) {
    const resumes = await Resume.find({ owner: userId }).sort({ createdAt: -1 });
    return resumes; // returns array of resumes for that user
  }
}
