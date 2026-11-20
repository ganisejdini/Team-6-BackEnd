/**
 * Report model definition
 * @module models/Report
 */

/**
 * @typedef {Object} Report
 * @property {string} id
 * @property {string} reporterId
 * @property {'experience'|'comment'} targetType
 * @property {string} targetId
 * @property {string} reason
 * @property {'pending'|'reviewed'|'resolved'} status
 * @property {string} createdAt
 */

/**
 * Create a new Report object
 * @param {Partial<Report>} data
 * @returns {Report}
 */
export const createReport = (data) => ({
  id: data.id,
  reporterId: data.reporterId || null,
  targetType: data.targetType || 'experience',
  targetId: data.targetId || null,
  reason: data.reason || '',
  status: data.status || 'pending',
  createdAt: data.createdAt || new Date().toISOString()
});
