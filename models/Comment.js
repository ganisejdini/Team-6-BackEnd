/**
 * Comment model definition
 * @module models/Comment
 */

/**
 * @typedef {Object} Comment
 * @property {string} id
 * @property {string} text
 * @property {string} userId
 * @property {string} experienceId
 * @property {string} createdAt
 */

/**
 * Create a new Comment object
 * @param {Partial<Comment>} data
 * @returns {Comment}
 */
export const createComment = (data) => ({
  id: data.id,
  text: data.text,
  userId: data.userId,
  experienceId: data.experienceId,
  createdAt: data.createdAt || new Date().toISOString()
});
