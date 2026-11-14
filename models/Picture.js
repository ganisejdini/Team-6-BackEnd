/**
 * Creates a Picture object attached to an experience.
 * @param {Object} props
 * @returns {Object} picture
 */
export const Picture = ({ id, experienceId, uploaderId, url }) => ({
  id, experienceId, uploaderId, url, createdAt: new Date().toISOString(),
});
