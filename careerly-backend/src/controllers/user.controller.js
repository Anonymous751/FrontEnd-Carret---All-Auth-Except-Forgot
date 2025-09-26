// src/controllers/user.controller.js
import UserServices from "../services/user.service.js";

export default class UserController {
  /**
   * Get own profile
   */
  static async getMe(req, res, next) {
    try {
      const user = await UserServices.getMyProfile(req.user.id);
      res.json(user);
    } catch (err) {
      next(err);
    }
  }

  /**
   * Update own profile
   */
  static async updateMe(req, res, next) {
    try {
      const updatedUser = await UserServices.updateMyProfile(req.user.id, req.body);
      res.json(updatedUser);
    } catch (err) {
      next(err);
    }
  }

  /**
   * Change password
   */
  static async changeMyPassword(req, res, next) {
    try {
      const { oldPassword, newPassword } = req.body;
      const result = await UserServices.changePassword(req.user.id, oldPassword, newPassword);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  /**
   * Get any user by ID (admin)
   */
  static async getUser(req, res, next) {
    try {
      const user = await UserServices.getUserById(req.params.id);
      res.json(user);
    } catch (err) {
      next(err);
    }
  }

  /**
   * List users (admin)
   */
  static async listUsers(req, res, next) {
    try {
      const { page = 1, limit = 10, role, search } = req.query;
      const filters = {};
      if (role) filters.role = role;
      if (search) filters.$text = { $search: search };

      const result = await UserServices.listUsers(filters, parseInt(page), parseInt(limit));
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  /**
   * Delete user (admin)
   */
  static async deleteUser(req, res, next) {
    try {
      const result = await UserServices.deleteUser(req.params.id);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  /**
   * List resumes of a user
   */
  static async listResumes(req, res, next) {
    try {
      const resumes = await UserServices.listUserResumes(req.params.id);
      res.json(resumes);
    } catch (err) {
      next(err);
    }
  }
}
