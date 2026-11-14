import { Router } from 'express';
import * as c from '../controllers/experienceController.js';
import { requireUser } from '../middleware/auth.js';
import { requireFields } from '../middleware/validation.js';
import { uploadPicture } from '../middleware/upload.js';

const router = Router();

router.get('/', c.listExperiences);
router.post('/', requireUser, c.createExperience);
router.get('/:expID', c.getExperience);
router.put('/:expID', requireUser, c.updateExperience);
router.delete('/:expID', requireUser, c.deleteExperience);
router.post('/:expID/pictures', requireUser, uploadPicture, c.uploadPicture);
router.post('/:expID/comments', requireUser, requireFields(['text'], 'Comment text is required'), c.addComment);
router.post('/:expID/users', requireUser, requireFields(['userID']), c.addMember);

export default router;
