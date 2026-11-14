import { Router } from 'express';
import * as c from '../controllers/commentController.js';
import { requireUser } from '../middleware/auth.js';
import { requireFields } from '../middleware/validation.js';

const router = Router();

router.put('/:commentID', requireUser, requireFields(['text'], 'Comment text is required'), c.updateComment);
router.delete('/:commentID', requireUser, c.deleteComment);

export default router;
