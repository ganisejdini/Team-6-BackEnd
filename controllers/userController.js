import * as userService from '../services/userService.js';
import * as followService from '../services/followService.js';
import * as notificationService from '../services/notificationService.js';
import { asyncHandler, forbidden } from '../utils/helpers.js';
import { sendSuccess } from '../utils/responses.js';

/**
 * Throws 403 if the logged-in user is not the given user.
 * @param {import('express').Request} req
 * @param {string} userId
 */
const assertSelf = (req, userId) => {
  if (req.currentUser.id !== userId) throw forbidden('You can only change your own profile');
};

/** GET /api/users/:userID - user profile with follow stats. */
export const getUser = asyncHandler(async (req, res) => {
  const user = await userService.getUserById(req.params.userID);
  return sendSuccess(res, user, 'User found');
});

/** PUT /api/users/:userID - update personal information. */
export const updateUser = asyncHandler(async (req, res) => {
  assertSelf(req, req.params.userID);
  const user = await userService.updatePersonalInfo(req.params.userID, req.body);
  return sendSuccess(res, user, 'Personal Information saved successfully');
});

/** PUT /api/users/:userID/profileType - set profile public/private. */
export const updateProfileType = asyncHandler(async (req, res) => {
  assertSelf(req, req.params.userID);
  const user = await userService.updateProfileType(req.params.userID, req.body.profileType);
  return sendSuccess(res, user, `Profile is now ${user.profileType}`);
});

/** GET /api/users/:userID/mutual-followers - users that follow each other with userID. */
export const getMutualFollowers = asyncHandler(async (req, res) => {
  const list = await followService.getMutualFollowers(req.params.userID);
  return sendSuccess(res, list, `${list.length} mutual follower(s)`);
});

/** POST /api/users/:followedID/followers - follow a user. */
export const followUser = asyncHandler(async (req, res) => {
  const followerId = req.body.followerID || req.currentUser.id;
  if (followerId !== req.currentUser.id) throw forbidden('You can only follow users as yourself');
  const follow = await followService.followUser(followerId, req.params.followedID);
  const msg = follow.status === 'pending' ? 'Follow request sent' : 'You are now following this user';
  return sendSuccess(res, follow, msg, 201);
});

/** DELETE /api/users/:followedID/followers/:followerID - unfollow (or remove a follower). */
export const unfollowUser = asyncHandler(async (req, res) => {
  const { followedID, followerID } = req.params;
  if (![followedID, followerID].includes(req.currentUser.id)) throw forbidden('You are not part of this follow relationship');
  await followService.unfollowUser(followedID, followerID);
  return sendSuccess(res, null, 'Unfollowed successfully');
});

/** PUT /api/users/:userID/followers/requests/:followerID - accept or reject a follow request. */
export const respondToRequest = asyncHandler(async (req, res) => {
  assertSelf(req, req.params.userID);
  const result = await followService.respondToFollowRequest(req.params.userID, req.params.followerID, req.body.action);
  return sendSuccess(res, result, result ? 'Follow request accepted' : 'Follow request rejected');
});

/** GET /api/users/:userID/notifications - notifications of a user. */
export const getNotifications = asyncHandler(async (req, res) => {
  assertSelf(req, req.params.userID);
  const list = await notificationService.getNotificationsForUser(req.params.userID);
  return sendSuccess(res, list, `${list.length} notification(s)`);
});

/** POST /api/users/:recipientID/notifications - send a notification. */
export const sendNotification = asyncHandler(async (req, res) => {
  const notification = await notificationService.createNotification(
    req.params.recipientID,
    req.currentUser.id,
    req.body.message,
  );
  return sendSuccess(res, notification, 'Notification sent', 201);
});
