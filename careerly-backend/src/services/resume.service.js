// src/services/resume.service.js

import Resume from "../models/resume.model.js";

/**
 * ResumeServices
 * Handles all Resume-related business logic:
 * - Create, Read, Update, Delete
 * - File upload/download handled separately
 */
class ResumeServices {
  /**
   * Create a new resume
   * @param {Object} data - resume data
   * @param {string} userId - owner of resume
   */
  static async createResume(data, userId) {
    const resume = await Resume.create({
      ...data,
      owner: userId,
    });
    return resume;
  }

  /**
   * List resumes
   * @param {Object} filters - filter by owner, public, tags, etc
   * @param {Object} options - pagination: page, limit
   */
  static async listResumes(filters = {}, options = { page: 1, limit: 10 }) {
    const { page, limit } = options;
    const resumes = await Resume.find(filters)
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });
    const total = await Resume.countDocuments(filters);
    return { total, page, limit, resumes };
  }

  /**
   * Get single resume by ID
   * @param {string} resumeId
   * @param {string} userId optional - for checking ownership
   */
  static async getResumeById(resumeId, userId = null) {
    const resume = await Resume.findById(resumeId);
    if (!resume) throw new Error("Resume not found");

    // Optional: check ownership if userId provided
    if (userId && resume.owner.toString() !== userId) {
      throw new Error("Access denied");
    }
    return resume;
  }

  /**
   * Update a resume
   * @param {string} resumeId
   * @param {Object} data - fields to update
   * @param {string} userId - must be owner
   */
  static async updateResume(resumeId, data, userId) {
    const resume = await Resume.findById(resumeId);
    if (!resume) throw new Error("Resume not found");
    if (resume.owner.toString() !== userId) throw new Error("Access denied");

    Object.assign(resume, data);
    await resume.save();
    return resume;
  }

  /**
   * Delete a resume
   * @param {string} resumeId
   * @param {string} userId - must be owner
   */
  static async deleteResume(resumeId, userId) {
    const resume = await Resume.findById(resumeId);
    if (!resume) throw new Error("Resume not found");
    if (resume.owner.toString() !== userId) throw new Error("Access denied");

    await resume.remove();
    return { message: "Resume deleted successfully" };
  }

  /**
   * Upload file to resume
   * @param {string} resumeId
   * @param {string} userId
   * @param {Object} file - multer file object
   */
  static async addFileToResume(resumeId, file) {
    const resume = await Resume.findById(resumeId);
    if (!resume) throw new Error("Resume not found");

    resume.files.push({
      fileId: file.id, // GridFS file ID
      filename: file.filename,
      mimeType: file.mimetype,
      size: file.size,
    });

    await resume.save();
    return resume;
  }

static async addPhotoToResume(resumeId, file, userId) {
  const resume = await Resume.findById(resumeId);
  if (!resume) throw new Error("Resume not found");
  if (resume.owner.toString() !== userId) throw new Error("Access denied");

  resume.previewImageId = file.id; // GridFS ID
  await resume.save();
  return resume;
}

// ==============================================
  static async getPhotoStream(resumeId, userId, gfsBucket) {
  const resume = await Resume.findById(resumeId);
  if (!resume) throw new Error("Resume not found");

  // Optional: restrict access to owner (or allow if public)
  if (!resume.public && resume.owner.toString() !== userId) {
    throw new Error("Access denied");
  }

  if (!resume.previewImageId) throw new Error("No photo uploaded");

  return gfsBucket.openDownloadStream(resume.previewImageId);
}


  /**
   * Download file from resume
   * @param {string} resumeId
   * @param {string} fileId
   */
  static async getFile(resumeId, fileId) {
    const resume = await Resume.findById(resumeId);
    if (!resume) throw new Error("Resume not found");

    const file = resume.files.find(
      (f) => f.fileId.toString() === fileId.toString()
    );
    if (!file) throw new Error("File not found");
    return file;
  }
}

export default ResumeServices;
