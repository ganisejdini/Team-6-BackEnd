import { getDb } from '../config/database.js';
import * as experienceService from '../services/experienceService.js';
import * as pictureService from '../services/pictureService.js';
import * as commentService from '../services/commentService.js';
import { asyncHandler } from '../utils/helpers.js';
import { sendSuccess } from '../utils/responses.js';

/** GET /api/categories - list of experience categories. */
export const getCategories = asyncHandler(async (req, res) => sendSuccess(res, getDb().CATEGORIES, 'Categories'));

/** GET /api/experiences - search / list experiences. */
export const listExperiences = asyncHandler(async (req, res) => {
  const { keyword, experienceID, category, ownerID } = req.query;
  const sortByRating = String(req.query.sortByRating).toLowerCase() === 'true';
  const list = await experienceService.listExperiences(
    { keyword, experienceID, category, ownerID, sortByRating },
    req.currentUser?.id,
  );
  return sendSuccess(res, list, `${list.length} experience(s) found`);
});

/** GET /api/experiences/:expID - experience details. */
export const getExperience = asyncHandler(async (req, res) => {
  const exp = await experienceService.getExperienceDetails(req.params.expID, req.currentUser?.id);
  return sendSuccess(res, exp, 'Experience found');
});

/** POST /api/experiences - create experience. */
export const createExperience = asyncHandler(async (req, res) => {
  const exp = await experienceService.createExperience(req.body, req.currentUser.id);
  return sendSuccess(res, exp, 'Experience created!', 201);
});

/** PUT /api/experiences/:expID - update experience. */
export const updateExperience = asyncHandler(async (req, res) => {
  const exp = await experienceService.updateExperience(req.params.expID, req.body, req.currentUser.id);
  return sendSuccess(res, exp, 'Experience updated');
});

/** DELETE /api/experiences/:expID - delete experience. */
export const deleteExperience = asyncHandler(async (req, res) => {
  await experienceService.deleteExperience(req.params.expID, req.currentUser.id);
  return sendSuccess(res, null, 'Experience deleted');
});

/** POST /api/experiences/:expID/pictures - upload picture. */
export const uploadPicture = asyncHandler(async (req, res) => {
  const picture = await pictureService.addPicture(req.params.expID, req.file, req.currentUser.id);
  return sendSuccess(res, picture, 'Picture uploaded', 201);
});

/** POST /api/experiences/:expID/comments - add comment. */
export const addComment = asyncHandler(async (req, res) => {
  const comment = await commentService.addComment(req.params.expID, req.body.text, req.currentUser.id);
  return sendSuccess(res, comment, 'Comment added', 201);
});

/** POST /api/experiences/:expID/users - add mutual follower to experience. */
export const addMember = asyncHandler(async (req, res) => {
  const exp = await experienceService.addMemberToExperience(req.params.expID, req.body.userID, req.currentUser.id);
  return sendSuccess(res, exp, 'User added successfully');
});
