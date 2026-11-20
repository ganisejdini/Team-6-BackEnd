/**
 * Comment service — business logic for comments
 * @module services/commentService
 */

import { comments } from '../data/mockData.js';

/**
 * Edit a comment by ID
 * @param {string} commentID
 * @param {string} text
 * @returns {Promise<Object|null>}
 */
export const editComment = async (commentID, text) => {
  const idx = comments.findIndex((c) => c.id === commentID);
  if (idx === -1) return null;
  comments[idx].text = text;
  return comments[idx];
};

/**
 * Delete a comment by ID
 * @param {string} commentID
 * @returns {Promise<boolean>}
 */
export const deleteComment = async (commentID) => {
  const idx = comments.findIndex((c) => c.id === commentID);
  if (idx === -1) return false;
  comments.splice(idx, 1);
  return true;
};
