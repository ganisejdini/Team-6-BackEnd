import * as reportService from '../services/reportService.js';
import { asyncHandler } from '../utils/helpers.js';
import { sendSuccess } from '../utils/responses.js';

/** POST /api/reports - report inappropriate content. */
export const createReport = asyncHandler(async (req, res) => {
  const report = await reportService.createReport(req.body, req.currentUser.id);
  return sendSuccess(res, report, 'Report submitted. Thank you!', 201);
});
