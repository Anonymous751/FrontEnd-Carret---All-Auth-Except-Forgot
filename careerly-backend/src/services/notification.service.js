import Notification from "../models/notification.model.js";

class NotificationService {
  static async listUserNotifications(userId) {
    return Notification.find({ user: userId }).sort({ createdAt: -1 });
  }

  static async markAsRead(notificationId) {
    const notification = await Notification.findById(notificationId);
    if (!notification) throw new Error("Notification not found");

    notification.read = true;
    await notification.save();
    return notification;
  }

  static async createNotification(userId, type, message) {
    return Notification.create({ user: userId, type, message });
  }
}

export default NotificationService;
