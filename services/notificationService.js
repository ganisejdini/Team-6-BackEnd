/**
 * Notification service — business logic for notifications
 * @module services/notificationService
 */

import { notifications } from '../data/mockData.js';
import { generateId, now } from '../utils/helpers.js';

/**
 * Send a notification to a user
 * @param {string} recipientID
 * @param {Object} data
 * @returns {Promise<Object>}
 */
export const sendNotification = async (recipientID, data) => {
  const notif = {
    id: generateId(),
    recipientId: recipientID,
    senderId: data.senderID || null,
    message: data.message || '',
    read: false,
    createdAt: now()
  };
  notifications.push(notif);
  return notif;
};
