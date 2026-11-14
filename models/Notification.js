/**
 * Creates a Notification for a user.
 * @param {Object} props
 * @returns {Object} notification
 */
export const Notification = ({ id, recipientId, senderId = null, message }) => ({
  id, recipientId, senderId, message, read: false, createdAt: new Date().toISOString(),
});
