import multer from 'multer';
import { sendError } from '../utils/responses.js';

/**
 * Handles requests to routes that do not exist.
 * @type {import('express').RequestHandler}
 */
export const notFoundHandler = (req, res) =>
  sendError(res, 404, 'NotFoundError', `Route ${req.method} ${req.originalUrl} not found`);

/**
 * Central error handler. Differentiates error types:
 * - AppError (our own errors with status/type)
 * - Multer errors (file upload problems)
 * - JSON syntax errors (bad request body)
 * - anything else -> 500
 * @type {import('express').ErrorRequestHandler}
 */
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  if (err.status && err.type) {
    return sendError(res, err.status, err.type, err.message);
  }
  if (err instanceof multer.MulterError) {
    const msg = err.code === 'LIMIT_FILE_SIZE' ? 'Picture is too large (max 2MB).' : err.message;
    return sendError(res, 400, 'UploadError', msg);
  }
  if (err instanceof SyntaxError && 'body' in err) {
    return sendError(res, 400, 'ValidationError', 'Invalid JSON body');
  }
  console.error(err);
  return sendError(res, 500, 'InternalServerError', 'Something went wrong on the server');
};
