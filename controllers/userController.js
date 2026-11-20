/**
 * User controller
 * @module controllers/userController
 */

import * as userService from '../services/userService.js';
import { successResponse, errorResponse } from '../utils/responses.js';

/**
 * GET /api/users
 */
export const getUsers = async (req, res, next) => {
  try {
    const data = await userService.getAllUsers();
    return successResponse(res, data, 'Users retrieved successfully');
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/users/:userID
 */
export const getUserById = async (req, res, next) => {
  try {
    const data = await userService.getUserById(req.params.userID);
    if (!data) return errorResponse(res, 'User not found', 'Not found', 404);
    return successResponse(res, data, 'User retrieved successfully');
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/users/:userID
 */
export const updateUser = async (req, res, next) => {
  try {
    const data = await userService.updateUser(req.params.userID, req.body);
    if (!data) return errorResponse(res, 'User not found', 'Not found', 404);
    return successResponse(res, data, 'User updated successfully');
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/users/:followedID/followers
 */
export const followUser = async (req, res, next) => {
  try {
    const { followerID } = req.body;
    if (!followerID) return errorResponse(res, 'followerID is required', 'Validation error');
    const data = await userService.followUser(req.params.followedID, followerID);
    return successResponse(res, data, 'Follow relationship created', 201);
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/users/:followedID/followers/:followerID
 */
export const unfollowUser = async (req, res, next) => {
  try {
    const deleted = await userService.unfollowUser(req.params.followedID, req.params.followerID);
    if (!deleted) return errorResponse(res, 'Follow relationship not found', 'Not found', 404);
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/users/:userID/followers/requests/:followerID
 */
export const handleFollowRequest = async (req, res, next) => {
  try {
    const action = req.body.profileType === 'rejected' ? 'rejected' : 'accepted';
    const data = await userService.handleFollowRequest(req.params.userID, req.params.followerID, action);
    if (!data) return errorResponse(res, 'Pending follow request not found', 'Not found', 404);
    return successResponse(res, data, `Follow request ${action}`);
  } catch (err) {
    next(err);
  }
};
