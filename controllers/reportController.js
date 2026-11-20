/**
 * Report controller
 * @module controllers/reportController
 */

import * as reportService from '../services/reportService.js';
import { successResponse, errorResponse } from '../utils/responses.js';

/**
 * POST /api/reports
 */
export const createReport = async (req, res, next) => {
  try {
    const { reason } = req.body;
    if (!reason) return errorResponse(res, 'Reason is required', 'Validation error');
    const data = await reportService.createReport(req.body);
    return successResponse(res, data, 'Report submitted successfully', 201);
  } catch (err) {
    next(err);
  }
};
