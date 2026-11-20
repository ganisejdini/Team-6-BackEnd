/**
 * User routes
 * @module routes/userRoutes
 */

import { Router } from 'express';
import * as ctrl from '../controllers/userController.js';
import * as notifCtrl from '../controllers/notificationController.js';

const router = Router();

/** GET  /api/users — list all users */
router.get('/', ctrl.getUsers);

/** GET  /api/users/:userID — get user profile */
router.get('/:userID', ctrl.getUserById);

/** PUT  /api/users/:userID — update personal info */
router.put('/:userID', ctrl.updateUser);

/** POST /api/users/:followedID/followers — follow user */
router.post('/:followedID/followers', ctrl.followUser);

/** DELETE /api/users/:followedID/followers/:followerID — unfollow */
router.delete('/:followedID/followers/:followerID', ctrl.unfollowUser);

/** PUT /api/users/:userID/followers/requests/:followerID — accept/reject follow */
router.put('/:userID/followers/requests/:followerID', ctrl.handleFollowRequest);

/** POST /api/users/:recipientID/notifications — send notification */
router.post('/:recipientID/notifications', notifCtrl.sendNotification);

export default router;
