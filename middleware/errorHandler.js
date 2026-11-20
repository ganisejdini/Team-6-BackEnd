/**
 * Centralised error-handling middleware
 * @module middleware/errorHandler
 */

/**
 * Express error handler
 * @param {Error} err
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} _next
 */
export const errorHandler = (err, req, res, _next) => {
  console.error(`[ERROR] ${err.message}`);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    data: null,
    error: err.message || 'Internal Server Error',
    message: 'An error occurred'
  });
};
