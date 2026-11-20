/**
 * Notification controller
 * @module controllers/notificationController
 */

import * as notificationService from '../services/notificationService.js';
import { successResponse, errorResponse } from '../utils/responses.js';

/**
 * POST /api/users/:recipientID/notifications
 */
export const sendNotification = async (req, res, next) => {
  try {
    const { message } = req.body;
    if (!message) return errorResponse(res, 'Message is required', 'Validation error');
    const data = await notificationService.sendNotification(req.params.recipientID, req.body);
    return successResponse(res, data, 'Notification sent successfully', 201);
  } catch (err) {
    next(err);
  }
};
