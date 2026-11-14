/**
 * Creates a Comment object on an experience.
 * @param {Object} props
 * @returns {Object} comment
 */
export const Comment = ({ id, experienceId, userId, text }) => ({
  id, experienceId, userId, text, createdAt: new Date().toISOString(),
});
