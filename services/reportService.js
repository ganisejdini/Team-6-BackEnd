import { getDb } from '../config/database.js';
import { Report } from '../models/Report.js';
import { badRequest, generateId, notFound } from '../utils/helpers.js';
import { isNonEmptyString } from '../utils/validators.js';

/**
 * Submits a report for an experience or a comment (R-23).
 * @param {Object} data reason, experienceId, commentId
 * @param {string} reporterId
 * @returns {Promise<Object>} the new report
 */
export const createReport = async ({ reason, experienceId, commentId }, reporterId) => {
  const { experiences, comments, reports } = getDb();
  if (!isNonEmptyString(reason)) throw badRequest('Please write the reason for reporting');
  if (!experienceId && !commentId) throw badRequest('experienceId or commentId is required');
  if (experienceId && !experiences.some((e) => e.id === experienceId)) throw notFound('Experience not found');
  if (commentId && !comments.some((c) => c.id === commentId)) throw notFound('Comment not found');
  const report = Report({ id: generateId('r'), reporterId, experienceId, commentId, reason: reason.trim() });
  reports.push(report);
  return report;
};
