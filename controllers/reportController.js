/**
 * @file reportController.js
 * @description Controllers for reporting inappropriate content.
 */
import { reportService } from '../services/reportService.js';
import { sendResponse } from '../utils/responses.js';

export const reportController = {
  async submitReport(req, res, next) {
    try {
      const report = await reportService.submitReport(req.body.reportID, req.body.reason);
      return sendResponse(res, 201, true, report, 'Report submitted');
    } catch (error) {
      next(error);
    }
  }
};