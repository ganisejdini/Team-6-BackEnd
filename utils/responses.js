/**
 * @file responses.js
 * @description Standardized API response helper.
 */

/**
 * Sends a standardized JSON response.
 * @param {import('express').Response} res 
 * @param {number} statusCode 
 * @param {boolean} success 
 * @param {any} data 
 * @param {string|null} message 
 * @param {any} error 
 */
export const sendResponse = (res, statusCode, success, data = null, message = null, error = null) => {
  return res.status(statusCode).json({
    success,
    data,
    error,
    message
  });
};