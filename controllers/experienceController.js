/**
 * Experience controller
 * @module controllers/experienceController
 */

import * as experienceService from '../services/experienceService.js';
import { successResponse, errorResponse } from '../utils/responses.js';

/**
 * GET /api/experiences
 */
export const getExperiences = async (req, res, next) => {
  try {
    const data = await experienceService.getAllExperiences(req.query);
    return successResponse(res, data, 'Experiences retrieved successfully');
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/experiences/:expID
 */
export const getExperienceById = async (req, res, next) => {
  try {
    const data = await experienceService.getExperienceById(req.params.expID);
    if (!data) return errorResponse(res, 'Experience not found', 'Not found', 404);
    return successResponse(res, data, 'Experience retrieved successfully');
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/experiences
 */
export const createExperience = async (req, res, next) => {
  try {
    const { title } = req.body;
    if (!title) return errorResponse(res, 'Title is required', 'Validation error');
    const data = await experienceService.createExperience(req.body);
    return successResponse(res, data, 'Experience created successfully', 201);
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/experiences/:expID
 */
export const updateExperience = async (req, res, next) => {
  try {
    const data = await experienceService.updateExperience(req.params.expID, req.body);
    if (!data) return errorResponse(res, 'Experience not found', 'Not found', 404);
    return successResponse(res, data, 'Experience updated successfully');
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/experiences/:expID
 */
export const deleteExperience = async (req, res, next) => {
  try {
    const deleted = await experienceService.deleteExperience(req.params.expID);
    if (!deleted) return errorResponse(res, 'Experience not found', 'Not found', 404);
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/experiences/:expID/pictures
 */
export const uploadPicture = async (req, res, next) => {
  try {
    const data = await experienceService.addPicture(req.params.expID, req.body);
    if (!data) return errorResponse(res, 'Experience not found', 'Not found', 404);
    return successResponse(res, data, 'Picture uploaded successfully', 201);
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/experiences/:expID/comments
 */
export const addComment = async (req, res, next) => {
  try {
    const { text, userID } = req.body;
    if (!text) return errorResponse(res, 'Text is required', 'Validation error');
    const data = await experienceService.addComment(req.params.expID, req.body);
    if (!data) return errorResponse(res, 'Experience not found', 'Not found', 404);
    return successResponse(res, data, 'Comment added successfully', 201);
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/experiences/:expID/users
 */
export const addParticipant = async (req, res, next) => {
  try {
    const { userID } = req.body;
    if (!userID) return errorResponse(res, 'userID is required', 'Validation error');
    const data = await experienceService.addParticipant(req.params.expID, userID);
    if (!data) return errorResponse(res, 'Experience not found', 'Not found', 404);
    return successResponse(res, data, 'User added to experience successfully');
  } catch (err) {
    next(err);
  }
};
