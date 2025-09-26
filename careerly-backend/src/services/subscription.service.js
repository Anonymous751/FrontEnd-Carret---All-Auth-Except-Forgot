import User from "../models/user.model.js";
import SubscriptionPlan from "../models/subscription.model.js";

class SubscriptionService {
  static async getCurrentSubscription(userId) {
    const user = await User.findById(userId).populate("subscription.plan");
    if (!user) throw new Error("User not found");
    return user.subscription;
  }

  static async listPlans() {
    return SubscriptionPlan.find({});
  }

  static async upgradeSubscription(userId, planId) {
    const plan = await SubscriptionPlan.findById(planId);
    if (!plan) throw new Error("Plan not found");

    const user = await User.findById(userId);
    if (!user) throw new Error("User not found");

    user.subscription.plan = plan._id;
    user.subscription.tier = plan.name;
    user.subscription.expiresAt = new Date(Date.now() + plan.durationInDays * 24 * 60 * 60 * 1000);
    user.subscription.isActive = true;

    await user.save();
    return user.subscription;
  }

  static async downgradeSubscription(userId, planId) {
    return this.upgradeSubscription(userId, planId); // similar logic
  }

  static async checkoutSubscription(userId, planId) {
    // Here you can integrate Stripe/PayPal/Razorpay payment
    // For now, just return a mock response
    const plan = await SubscriptionPlan.findById(planId);
    if (!plan) throw new Error("Plan not found");

    return {
      message: "Payment checkout initiated",
      plan: plan.name,
      amount: plan.price,
    };
  }
}

export default SubscriptionService;
