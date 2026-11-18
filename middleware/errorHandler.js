/**
 * @file errorHandler.js
 * @description Centralized error handling middleware.
 */
import { sendResponse } from '../utils/responses.js';

/**
 * Central error handling middleware differentiating error types.
 * @param {Error} err 
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 * @param {import('express').NextFunction} next 
 */
export const errorHandler = (err, req, res, next) => {
  console.error('🔥 Error caught by middleware:', err);

  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation Error: ' + err.message;
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid resource identifier format.';
  }

  return sendResponse(res, statusCode, false, null, message, err.stack);
};