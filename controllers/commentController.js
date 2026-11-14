import * as commentService from '../services/commentService.js';
import { asyncHandler } from '../utils/helpers.js';
import { sendSuccess } from '../utils/responses.js';

/** PUT /api/comments/:commentID - edit comment. */
export const updateComment = asyncHandler(async (req, res) => {
  const comment = await commentService.updateComment(req.params.commentID, req.body.text, req.currentUser.id);
  return sendSuccess(res, comment, 'Comment updated');
});

/** DELETE /api/comments/:commentID - delete comment. */
export const deleteComment = asyncHandler(async (req, res) => {
  await commentService.deleteComment(req.params.commentID, req.currentUser.id);
  return sendSuccess(res, null, 'Comment deleted');
});
