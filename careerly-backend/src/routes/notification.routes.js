import express from "express";
import NotificationController from "../controllers/notification.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

// List user notifications
router.get("/", protect, NotificationController.list);

// Mark as read
router.put("/:id/read", protect, NotificationController.markRead);

export default router;
