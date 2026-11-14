/**
 * Error with an HTTP status code, handled by the central error middleware.
 */
export class AppError extends Error {
  /**
   * @param {string} message message shown to the client
   * @param {number} status HTTP status code
   * @param {string} [type] error type (ValidationError, NotFoundError, ...)
   */
  constructor(message, status = 500, type = 'AppError') {
    super(message);
    this.status = status;
    this.type = type;
  }
}

/** @param {string} msg @returns {AppError} 400 error */
export const badRequest = (msg) => new AppError(msg, 400, 'ValidationError');
/** @param {string} msg @returns {AppError} 403 error */
export const forbidden = (msg) => new AppError(msg, 403, 'ForbiddenError');
/** @param {string} msg @returns {AppError} 404 error */
export const notFound = (msg) => new AppError(msg, 404, 'NotFoundError');
/** @param {string} msg @returns {AppError} 409 error */
export const conflict = (msg) => new AppError(msg, 409, 'ConflictError');
/** @param {string} msg @returns {AppError} 401 error */
export const unauthorized = (msg) => new AppError(msg, 401, 'UnauthorizedError');

/**
 * Generates a simple unique id with a prefix, e.g. "e-lq3x9a".
 * @param {string} prefix
 * @returns {string}
 */
export const generateId = (prefix) =>
  `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

/**
 * Wraps an async controller so that rejected promises reach the error middleware.
 * @param {Function} fn async (req, res, next) handler
 * @returns {Function}
 */
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

/**
 * Removes private fields (password) from a user object.
 * @param {Object} user
 * @returns {Object}
 */
export const publicUser = (user) => {
  if (!user) return user;
  const { password, ...rest } = user;
  return rest;
};
