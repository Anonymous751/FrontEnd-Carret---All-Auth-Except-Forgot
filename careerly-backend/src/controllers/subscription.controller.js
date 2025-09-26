import SubscriptionService from "../services/subscription.service.js";

class SubscriptionController {
  static async getCurrent(req, res) {
    try {
      const subscription = await SubscriptionService.getCurrentSubscription(req.user.id);
      res.json(subscription);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  static async listPlans(req, res) {
    try {
      const plans = await SubscriptionService.listPlans();
      res.json(plans);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  static async upgrade(req, res) {
    try {
      const subscription = await SubscriptionService.upgradeSubscription(req.user.id, req.body.planId);
      res.json({ message: "Subscription upgraded", subscription });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  static async downgrade(req, res) {
    try {
      const subscription = await SubscriptionService.downgradeSubscription(req.user.id, req.body.planId);
      res.json({ message: "Subscription downgraded", subscription });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  static async checkout(req, res) {
    try {
      const checkoutInfo = await SubscriptionService.checkoutSubscription(req.user.id, req.body.planId);
      res.json(checkoutInfo);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
}

export default SubscriptionController;
