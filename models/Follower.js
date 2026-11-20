/**
 * Follower model definition
 * @module models/Follower
 */

/**
 * @typedef {Object} Follower
 * @property {string} id
 * @property {string} followerId
 * @property {string} followedId
 * @property {'pending'|'accepted'|'rejected'} status
 * @property {string} createdAt
 */

/**
 * Create a new Follower object
 * @param {Partial<Follower>} data
 * @returns {Follower}
 */
export const createFollower = (data) => ({
  id: data.id,
  followerId: data.followerId,
  followedId: data.followedId,
  status: data.status || 'pending',
  createdAt: data.createdAt || new Date().toISOString()
});
