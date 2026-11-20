/**
 * Report service — business logic for reports
 * @module services/reportService
 */

import { reports } from '../data/mockData.js';
import { generateId, now } from '../utils/helpers.js';

/**
 * Create a new report
 * @param {Object} data
 * @returns {Promise<Object>}
 */
export const createReport = async (data) => {
  const report = {
    id: data.reportID || generateId(),
    reporterId: data.reporterId || null,
    targetType: data.targetType || 'experience',
    targetId: data.targetId || null,
    reason: data.reason || '',
    status: 'pending',
    createdAt: now()
  };
  reports.push(report);
  return report;
};
