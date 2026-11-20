/**
 * Validation utilities
 * @module utils/validators
 */

import { CATEGORIES, VISIBILITY, RATING_MIN, RATING_MAX } from '../config/constants.js';

/**
 * Check if a value is a non-empty string
 * @param {*} val
 * @returns {boolean}
 */
export const isNonEmptyString = (val) => typeof val === 'string' && val.trim().length > 0;

/**
 * Validate experience category
 * @param {string} category
 * @returns {boolean}
 */
export const isValidCategory = (category) => CATEGORIES.includes(category);

/**
 * Validate visibility
 * @param {string} visibility
 * @returns {boolean}
 */
export const isValidVisibility = (visibility) => VISIBILITY.includes(visibility);

/**
 * Validate rating
 * @param {number} rating
 * @returns {boolean}
 */
export const isValidRating = (rating) => {
  const num = Number(rating);
  return Number.isInteger(num) && num >= RATING_MIN && num <= RATING_MAX;
};

/**
 * Validate email format (basic)
 * @param {string} email
 * @returns {boolean}
 */
export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
