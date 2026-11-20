/**
 * Experience model definition
 * @module models/Experience
 */

/**
 * @typedef {Object} Experience
 * @property {string} id
 * @property {string} title
 * @property {string} location
 * @property {string} date
 * @property {'public'|'private'} visibility
 * @property {'coffee'|'activities'|'sights'|'bars'|'restaurants'|'shopping'|'sports'} category
 * @property {string} description
 * @property {number} rating
 * @property {string} creatorId
 * @property {string[]} participants
 * @property {string} createdAt
 */

/**
 * Create a new Experience object
 * @param {Partial<Experience>} data
 * @returns {Experience}
 */
export const createExperience = (data) => ({
  id: data.id,
  title: data.title,
  location: data.location || '',
  date: data.date || new Date().toISOString(),
  visibility: data.visibility || 'public',
  category: data.category || 'activities',
  description: data.description || '',
  rating: data.rating || 0,
  creatorId: data.creatorId || null,
  participants: data.participants || [],
  createdAt: data.createdAt || new Date().toISOString()
});
