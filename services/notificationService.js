import { getDb } from '../config/database.js';
import { Notification } from '../models/Notification.js';
import { badRequest, generateId, notFound } from '../utils/helpers.js';
import { isNonEmptyString } from '../utils/validators.js';

/**
 * Creates and stores a notification for a user.
 * @param {string} recipientId
 * @param {string|null} senderId
 * @param {string} message
 * @returns {Promise<Object>} the new notification
 */
export const createNotification = async (recipientId, senderId, message) => {
  const { users, notifications } = getDb();
  if (!users.some((u) => u.id === recipientId)) throw notFound('Recipient user not found');
  if (!isNonEmptyString(message)) throw badRequest('Notification message is required');
  const notification = Notification({ id: generateId('n'), recipientId, senderId, message: message.trim() });
  notifications.push(notification);
  return notification;
};

/**
 * Returns the notifications of a user (newest first).
 * @param {string} userId
 * @returns {Promise<Object[]>}
 */
export const getNotificationsForUser = async (userId) => {
  const { users, notifications } = getDb();
  if (!users.some((u) => u.id === userId)) throw notFound('User not found');
  return notifications
    .filter((n) => n.recipientId === userId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
};
