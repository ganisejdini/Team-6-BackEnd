/**
 * @file comments.js
 * @description Express router for comment resources.
 */
import { Router } from 'express';
import { commentController } from '../controllers/commentController.js';

const router = Router();

router.put('/:commentID', commentController.updateComment);
router.delete('/:commentID', commentController.deleteComment);

export default router;