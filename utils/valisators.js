/**
 * @file validators.js
 * @description Input validation helper functions.
 */

/**
 * Checks if a string is a valid image format.
 * @param {string} filename 
 * @returns {boolean}
 */
export const isValidImageFile = (filename) => {
  if (!filename) return false;
  const validExtensions = ['.jpg', '.jpeg', '.png', '.webp'];
  return validExtensions.some(ext => filename.toLowerCase().endsWith(ext));
};