import * as pictureService from '../services/pictureService.js';
import { asyncHandler } from '../utils/helpers.js';
import { sendSuccess } from '../utils/responses.js';

/** DELETE /api/pictures/:pictureID - delete picture. */
export const deletePicture = asyncHandler(async (req, res) => {
  await pictureService.deletePicture(req.params.pictureID, req.currentUser.id);
  return sendSuccess(res, null, 'Picture deleted');
});
