import { badRequest } from '../utils/helpers.js';
import { isNonEmptyString } from '../utils/validators.js';

/**
 * Creates a middleware that checks that the given body fields are non-empty.
 * @param {string[]} fields required field names
 * @param {string} [message] custom error message
 * @returns {import('express').RequestHandler}
 */
export const requireFields = (fields, message) => (req, res, next) => {
  const missing = fields.filter((f) => {
    const v = req.body?.[f];
    return v === undefined || v === null || (typeof v === 'string' && !isNonEmptyString(v));
  });
  if (missing.length) {
    return next(badRequest(message || `Missing required field(s): ${missing.join(', ')}`));
  }
  return next();
};
