/**
 * @file commentController.js
 * @description Controllers for comment management.
 */
import { commentService } from '../services/commentService.js';
import { sendResponse } from '../utils/responses.js';

export const commentController = {
  async updateComment(req, res, next) {
    try {
      const updated = await commentService.updateComment(req.params.commentID, req.body.text);
      if (!updated) return sendResponse(res, 404, false, null, 'Comment not found');
      return sendResponse(res, 200, true, updated, 'Comment updated');
    } catch (error) {
      next(error);
    }
  },

  async deleteComment(req, res, next) {
    try {
      const deleted = await commentService.deleteComment(req.params.commentID);
      if (!deleted) return sendResponse(res, 404, false, null, 'Comment not found');
      return sendResponse(res, 204, true, null, 'Comment deleted');
    } catch (error) {
      next(error);
    }
  }
};