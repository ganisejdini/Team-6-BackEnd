/**
 * @file users.js
 * @description Express router for user profiles and relationships.
 */
import { Router } from 'express';
import { userController } from '../controllers/userController.js';
import { validateUserProfile } from '../middleware/validation.js';

const router = Router();

router.put('/:userID', validateUserProfile, userController.updateUserInfo);
router.post('/:followedID/followers', userController.followUser);
router.delete('/:followedID/followers/:followerID', userController.unfollowUser);
router.put('/:userID/followers/requests/:followerID', userController.handleFollowRequest);
router.post('/:recipientID/notifications', userController.sendNotification);

export default router;