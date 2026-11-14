/**
 * Sends a successful response with the standard shape {success, data, error, message}.
 * @param {import('express').Response} res
 * @param {*} data
 * @param {string} [message]
 * @param {number} [status=200]
 * @returns {import('express').Response}
 */
export const sendSuccess = (res, data, message = 'OK', status = 200) =>
  res.status(status).json({ success: true, data, error: null, message });

/**
 * Sends an error response with the standard shape {success, data, error, message}.
 * @param {import('express').Response} res
 * @param {number} status
 * @param {string} error short error code
 * @param {string} message human-readable message
 * @returns {import('express').Response}
 */
export const sendError = (res, status, error, message) =>
  res.status(status).json({ success: false, data: null, error, message });
