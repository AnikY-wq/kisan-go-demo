const Notification = require('../models/Notification');

class NotificationService {
  async create(userId, type, title, message, data = {}, options = {}) {
    const notification = new Notification({
      user: userId,
      type,
      title,
      message,
      data,
      priority: options.priority || 'medium',
      actionUrl: options.actionUrl,
      expiresAt: options.expiresAt,
    });

    await notification.save();
    return notification;
  }

  async markAsRead(notificationId, userId) {
    const notification = await Notification.findOne({
      _id: notificationId,
      user: userId,
    });

    if (notification) {
      notification.markAsRead();
      await notification.save();
    }

    return notification;
  }

  async markAllAsRead(userId) {
    return await Notification.updateMany(
      { user: userId, isRead: false },
      { isRead: true, readAt: new Date() }
    );
  }

  async getUserNotifications(userId, limit = 50) {
    return await Notification.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(limit);
  }

  async getUnreadCount(userId) {
    return await Notification.countDocuments({ user: userId, isRead: false });
  }
}

module.exports = new NotificationService();

