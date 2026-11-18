/**
 * @file userController.js
 * @description Controllers for user profile and social actions.
 */
import { userService } from '../services/userService.js';
import { sendResponse } from '../utils/responses.js';

export const userController = {
  async updateUserInfo(req, res, next) {
    try {
      const updated = await userService.updateUser(req.params.userID, req.body);
      return sendResponse(res, 200, true, updated, 'Information updated');
    } catch (error) {
      next(error);
    }
  },

  async followUser(req, res, next) {
    try {
      const result = await userService.followUser(req.params.followedID, req.body.followerID);
      return sendResponse(res, 201, true, result, result.message);
    } catch (error) {
      next(error);
    }
  },

  async unfollowUser(req, res, next) {
    try {
      await userService.unfollowUser(req.params.followedID, req.params.followerID);
      return sendResponse(res, 204, true, null, 'Unfollowed successfully');
    } catch (error) {
      next(error);
    }
  },

  async handleFollowRequest(req, res, next) {
    try {
      await userService.handleFollowRequest(req.params.userID, req.params.followerID, req.body.profileType);
      return sendResponse(res, 200, true, null, 'Request processed');
    } catch (error) {
      next(error);
    }
  },

  async sendNotification(req, res, next) {
    try {
      const notif = await userService.sendNotification(req.params.recipientID, req.body.senderID, req.body.message);
      return sendResponse(res, 201, true, notif, 'Notification sent');
    } catch (error) {
      next(error);
    }
  }
};