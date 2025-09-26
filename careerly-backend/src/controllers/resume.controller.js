// src/controllers/resume.controller.js

import ResumeServices from "../services/resume.service.js";

/**
 * ResumeController
 * Handles all API endpoints for Resume resource
 */
class ResumeController {
  // -----------------------------
  // CREATE RESUME
  // -----------------------------
  static async create(req, res, next) {
    try {
      const resume = await ResumeServices.createResume(req.body, req.user.id);
      res.status(201).json({ success: true, resume });
    } catch (err) {
      next(err);
    }
  }

  // -----------------------------
  // LIST RESUMES
  // -----------------------------
 static async list(req, res, next) {
  try {
    const { page = 1, limit = 10, publicOnly } = req.query;
    const filters = {};

    if (publicOnly === "true") {
      filters.public = true;
    } else if (req.user.role !== "admin") {
      // Only non-admin users get filtered by owner
      filters.owner = req.user.id;
    }
    // Admin sees all resumes without filter

    const result = await ResumeServices.listResumes(filters, { page, limit });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

  // -----------------------------
  // GET SINGLE RESUME
  // -----------------------------
  static async get(req, res, next) {
    try {
      const resume = await ResumeServices.getResumeById(
        req.params.id,
        req.user?.id
      );
      res.json(resume);
    } catch (err) {
      next(err);
    }
  }

  // -----------------------------
  // UPDATE RESUME
  // -----------------------------
  static async update(req, res, next) {
    try {
      const resume = await ResumeServices.updateResume(
        req.params.id,
        req.body,
        req.user.id
      );
      res.json(resume);
    } catch (err) {
      next(err);
    }
  }

  // -----------------------------
  // DELETE RESUME
  // -----------------------------
  static async delete(req, res, next) {
    try {
      const result = await ResumeServices.deleteResume(
        req.params.id,
        req.user.id
      );
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  // -----------------------------
  // UPLOAD FILE
  // -----------------------------
  static async uploadFile(req, res, next) {
    try {
      // req.file contains info from multer
      const resume = await ResumeServices.addFileToResume(
        req.params.id,
        req.file
      );
      res.status(200).json({
        success: true,
        message: "File uploaded successfully",
        resume,
      });
    } catch (err) {
      next(err);
    }
  }

  static async uploadPhoto(req, res, next) {
    try {
      const resume = await ResumeServices.addPhotoToResume(
        req.params.id,
        req.file,
        req.user.id
      );

      res.status(200).json({
        success: true,
        message: "Photo uploaded successfully",
        previewImageId: resume.previewImageId,
      });
    } catch (err) {
      next(err);
    }
  }

  // =============================
  static async getPhoto(req, res, next) {
    try {
      const stream = await ResumeServices.getPhotoStream(
        req.params.id,
        req.user.id,
        req.app.locals.gfs
      );

      // stream is a readable stream from GridFS
      stream.on("error", (err) => next(err));
      stream.pipe(res);
    } catch (err) {
      next(err);
    }
  }

  // -----------------------------
  // DOWNLOAD FILE
  // -----------------------------
  static async downloadFile(req, res, next) {
    try {
      const file = await ResumeServices.getFile(
        req.params.id,
        req.params.fileId
      );

      res.setHeader("Content-Type", file.mimeType);
      res.setHeader(
        "Content-Disposition",
        `attachment; filename="${file.filename}"`
      );

      const downloadStream = req.app.locals.gfs.openDownloadStream(file.fileId);
      downloadStream.on("error", (err) => {
        return next(err);
      });
      downloadStream.pipe(res);
    } catch (err) {
      next(err);
    }
  }
}

export default ResumeController;
