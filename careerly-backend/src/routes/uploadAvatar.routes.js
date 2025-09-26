import express from "express";
import UploadController from "../controllers/uploadAvatar.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { attachGFS } from "../middlewares/gridFs.middleware.js";
import upload from "../config/multerGridFs.js";

const router = express.Router();

// Upload file (avatar / resume)
router.post(
  "/me/upload-avatar",
  protect,
  upload.single("file"), // expects "file" field
  UploadController.upload
);

// Download file
router.get(
  "/me/download-avatar/:fileId",
  protect,
  attachGFS,
  UploadController.download
);

export default router;
