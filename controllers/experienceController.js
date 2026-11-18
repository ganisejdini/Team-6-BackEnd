/**
 * @file experienceController.js
 * @description Controllers for experience endpoints.
 */
import { experienceService } from '../services/experienceService.js';
import { commentService } from '../services/commentService.js';
import { sendResponse } from '../utils/responses.js';

export const experienceController = {
  async getExperiences(req, res, next) {
    try {
      const results = await experienceService.getAllExperiences(req.query);
      return sendResponse(res, 200, true, results, 'Experiences retrieved successfully');
    } catch (error) {
      next(error);
    }
  },

  async addExperience(req, res, next) {
    try {
      const newExp = await experienceService.createExperience(req.body);
      return sendResponse(res, 201, true, newExp, 'Experience created successfully');
    } catch (error) {
      next(error);
    }
  },

  async updateExperience(req, res, next) {
    try {
      const updated = await experienceService.updateExperience(req.params.expID, req.body);
      if (!updated) return sendResponse(res, 404, false, null, 'Experience not found');
      return sendResponse(res, 200, true, updated, 'Experience updated');
    } catch (error) {
      next(error);
    }
  },

  async deleteExperience(req, res, next) {
    try {
      const deleted = await experienceService.deleteExperience(req.params.expID);
      if (!deleted) return sendResponse(res, 404, false, null, 'Experience not found');
      return sendResponse(res, 204, true, null, 'Experience deleted');
    } catch (error) {
      next(error);
    }
  },

  async uploadPicture(req, res, next) {
    try {
      const { pictureID, pictureFile } = req.body;
      const updated = await experienceService.addPicture(req.params.expID, pictureID, pictureFile);
      if (!updated) return sendResponse(res, 404, false, null, 'Experience not found');
      return sendResponse(res, 201, true, updated, 'Picture uploaded');
    } catch (error) {
      next(error);
    }
  },

  async addComment(req, res, next) {
    try {
      const { userID, text, commentID } = req.body;
      const comment = await commentService.addComment(req.params.expID, userID, text, commentID);
      return sendResponse(res, 201, true, comment, 'Comment added');
    } catch (error) {
      next(error);
    }
  },

  async addMutualUser(req, res, next) {
    try {
      const { userID } = req.body;
      const updated = await experienceService.addMutualUser(req.params.expID, userID);
      return sendResponse(res, 200, true, updated, 'User added to experience');
    } catch (error) {
      next(error);
    }
  }
};