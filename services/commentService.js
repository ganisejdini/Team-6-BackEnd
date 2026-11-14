import { getDb } from '../config/database.js';
import { Comment } from '../models/Comment.js';
import { badRequest, forbidden, generateId, notFound } from '../utils/helpers.js';
import { isNonEmptyString } from '../utils/validators.js';
import { canView, findExperienceOrThrow } from './experienceService.js';

/**
 * Adds a comment to an experience (R-4, R-28).
 * @param {string} expId
 * @param {string} text
 * @param {string} userId
 * @returns {Promise<Object>} the new comment
 */
export const addComment = async (expId, text, userId) => {
  const exp = findExperienceOrThrow(expId);
  if (!canView(exp, userId)) throw forbidden('You cannot comment on this experience');
  if (!isNonEmptyString(text)) throw badRequest('Comment text is required');
  const comment = Comment({ id: generateId('c'), experienceId: expId, userId, text: text.trim() });
  getDb().comments.push(comment);
  return comment;
};

/**
 * Finds a comment or throws 404.
 * @param {string} commentId
 * @returns {Object}
 */
const findCommentOrThrow = (commentId) => {
  const comment = getDb().comments.find((c) => c.id === commentId);
  if (!comment) throw notFound('Comment not found');
  return comment;
};

/**
 * Edits a comment (R-11). Only the author can edit.
 * @param {string} commentId
 * @param {string} text
 * @param {string} userId
 * @returns {Promise<Object>} updated comment
 */
export const updateComment = async (commentId, text, userId) => {
  const comment = findCommentOrThrow(commentId);
  if (comment.userId !== userId) throw forbidden('You can only edit your own comments');
  if (!isNonEmptyString(text)) throw badRequest('Comment text is required');
  comment.text = text.trim();
  comment.updatedAt = new Date().toISOString();
  return comment;
};

/**
 * Deletes a comment (R-12). The author or the experience owner can delete it.
 * @param {string} commentId
 * @param {string} userId
 * @returns {Promise<void>}
 */
export const deleteComment = async (commentId, userId) => {
  const { comments } = getDb();
  const comment = findCommentOrThrow(commentId);
  const exp = findExperienceOrThrow(comment.experienceId);
  if (comment.userId !== userId && exp.ownerId !== userId) throw forbidden('You can only delete your own comments');
  comments.splice(comments.indexOf(comment), 1);
};
