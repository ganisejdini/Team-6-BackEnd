/**
 * Standardised API response helpers
 * @module utils/responses
 */

/**
 * Send a success response
 * @param {import('express').Response} res
 * @param {*} data
 * @param {string} message
 * @param {number} statusCode
 */
export const successResponse = (res, data, message = 'Success', statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    data,
    error: null,
    message
  });
};

/**
 * Send an error response
 * @param {import('express').Response} res
 * @param {string} error
 * @param {string} message
 * @param {number} statusCode
 */
export const errorResponse = (res, error, message = 'Error', statusCode = 400) => {
  return res.status(statusCode).json({
    success: false,
    data: null,
    error,
    message
  });
};
