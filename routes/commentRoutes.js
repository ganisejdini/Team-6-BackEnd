/**
 * Comment routes
 * @module routes/commentRoutes
 */

import { Router } from 'express';
import * as ctrl from '../controllers/commentController.js';

const router = Router();

/** PUT    /api/comments/:commentID — edit comment */
router.put('/:commentID', ctrl.editComment);

/** DELETE /api/comments/:commentID — delete comment */
router.delete('/:commentID', ctrl.deleteComment);

export default router;
