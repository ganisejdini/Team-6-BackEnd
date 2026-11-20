/**
 * General helper utilities
 * @module utils/helpers
 */

import { v4 as uuidv4 } from 'uuid';

/**
 * Generate a new UUID
 * @returns {string}
 */
export const generateId = () => uuidv4();

/**
 * Get the current ISO timestamp
 * @returns {string}
 */
export const now = () => new Date().toISOString();
