/**
 * Notification model definition
 * @module models/Notification
 */

/**
 * @typedef {Object} Notification
 * @property {string} id
 * @property {string} recipientId
 * @property {string} senderId
 * @property {string} message
 * @property {boolean} read
 * @property {string} createdAt
 */

/**
 * Create a new Notification object
 * @param {Partial<Notification>} data
 * @returns {Notification}
 */
export const createNotification = (data) => ({
  id: data.id,
  recipientId: data.recipientId,
  senderId: data.senderId || null,
  message: data.message || '',
  read: data.read || false,
  createdAt: data.createdAt || new Date().toISOString()
});
