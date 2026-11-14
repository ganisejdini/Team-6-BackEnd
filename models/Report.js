/**
 * Creates a Report for inappropriate content.
 * @param {Object} props
 * @returns {Object} report
 */
export const Report = ({ id, reporterId, experienceId = null, commentId = null, reason }) => ({
  id, reporterId, experienceId, commentId, reason, status: 'open', createdAt: new Date().toISOString(),
});
