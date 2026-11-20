/**
 * Picture model definition
 * @module models/Picture
 */

/**
 * @typedef {Object} Picture
 * @property {string} id
 * @property {string} filename
 * @property {string} url
 * @property {string} experienceId
 * @property {string} uploadedBy
 * @property {string} createdAt
 */

/**
 * Create a new Picture object
 * @param {Partial<Picture>} data
 * @returns {Picture}
 */
export const createPicture = (data) => ({
  id: data.id,
  filename: data.filename || '',
  url: data.url || '',
  experienceId: data.experienceId,
  uploadedBy: data.uploadedBy || null,
  createdAt: data.createdAt || new Date().toISOString()
});
