/**
 * Auth service — simple login logic
 * @module services/authService
 */

import { users } from '../data/mockData.js';

/**
 * Authenticate a user by email and password
 * @param {string} email
 * @param {string} password
 * @returns {Promise<Object|null>}
 */
export const login = async (email, password) => {
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) return null;
  const { password: _pw, ...safe } = user;
  return safe;
};
