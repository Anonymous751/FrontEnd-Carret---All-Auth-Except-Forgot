import express from "express";
import SubscriptionController from "../controllers/subscription.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", protect, SubscriptionController.getCurrent);
router.get("/plans", protect, SubscriptionController.listPlans);
router.post("/upgrade", protect, SubscriptionController.upgrade);
router.post("/downgrade", protect, SubscriptionController.downgrade);
router.post("/checkout", protect, SubscriptionController.checkout);

export default router;
