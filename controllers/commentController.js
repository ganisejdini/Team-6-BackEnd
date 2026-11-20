/**
 * Comment controller
 * @module controllers/commentController
 */

import * as commentService from '../services/commentService.js';
import { successResponse, errorResponse } from '../utils/responses.js';

/**
 * PUT /api/comments/:commentID
 */
export const editComment = async (req, res, next) => {
  try {
    const { text } = req.body;
    if (!text) return errorResponse(res, 'Text is required', 'Validation error');
    const data = await commentService.editComment(req.params.commentID, text);
    if (!data) return errorResponse(res, 'Comment not found', 'Not found', 404);
    return successResponse(res, data, 'Comment updated successfully');
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/comments/:commentID
 */
export const deleteComment = async (req, res, next) => {
  try {
    const deleted = await commentService.deleteComment(req.params.commentID);
    if (!deleted) return errorResponse(res, 'Comment not found', 'Not found', 404);
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};
