import { Router } from 'express';
import * as c from '../controllers/userController.js';
import { requireUser } from '../middleware/auth.js';
import { requireFields } from '../middleware/validation.js';

const router = Router();

router.get('/:userID', c.getUser);
router.put('/:userID', requireUser, c.updateUser);
router.put('/:userID/profileType', requireUser, requireFields(['profileType']), c.updateProfileType);
router.get('/:userID/mutual-followers', c.getMutualFollowers);
router.post('/:followedID/followers', requireUser, c.followUser);
router.delete('/:followedID/followers/:followerID', requireUser, c.unfollowUser);
router.put('/:userID/followers/requests/:followerID', requireUser, requireFields(['action']), c.respondToRequest);
router.get('/:userID/notifications', requireUser, c.getNotifications);
router.post('/:recipientID/notifications', requireUser, requireFields(['message']), c.sendNotification);

export default router;
