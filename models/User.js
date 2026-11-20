/**
 * User model definition
 * @module models/User
 */

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} email
 * @property {string} password
 * @property {string} name
 * @property {string} surname
 * @property {string} dateOfBirth
 * @property {string} nationality
 * @property {string} gender
 * @property {string} profilePhoto
 * @property {'public'|'private'} profileType
 * @property {string} createdAt
 */

/**
 * Create a new User object
 * @param {Partial<User>} data
 * @returns {User}
 */
export const createUser = (data) => ({
  id: data.id,
  email: data.email,
  password: data.password,
  name: data.name,
  surname: data.surname,
  dateOfBirth: data.dateOfBirth || null,
  nationality: data.nationality || null,
  gender: data.gender || null,
  profilePhoto: data.profilePhoto || null,
  profileType: data.profileType || 'public',
  createdAt: data.createdAt || new Date().toISOString()
});
