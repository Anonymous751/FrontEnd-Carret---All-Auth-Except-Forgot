import NotificationService from "../services/notification.service.js";

class NotificationController {
  static async list(req, res) {
    try {
      const notifications = await NotificationService.listUserNotifications(req.user.id);
      res.json(notifications);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }

  static async markRead(req, res) {
    try {
      const notification = await NotificationService.markAsRead(req.params.id);
      res.json({ message: "Notification marked as read", notification });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
}

export default NotificationController;
