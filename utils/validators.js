/**
 * Checks that a value is a non-empty string.
 * @param {*} value
 * @returns {boolean}
 */
export const isNonEmptyString = (value) => typeof value === 'string' && value.trim().length > 0;

/**
 * Checks that a value is a valid ISO date (YYYY-MM-DD).
 * @param {*} value
 * @returns {boolean}
 */
export const isValidDate = (value) =>
  typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));

/**
 * Checks that a value is a simple e-mail address.
 * @param {*} value
 * @returns {boolean}
 */
export const isValidEmail = (value) => typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

/**
 * Checks that a rating is an integer from 1 to 5.
 * @param {*} value
 * @returns {boolean}
 */
export const isValidRating = (value) => Number.isInteger(Number(value)) && Number(value) >= 1 && Number(value) <= 5;
