import { Router } from 'express';
import { deletePicture } from '../controllers/pictureController.js';
import { requireUser } from '../middleware/auth.js';

const router = Router();

router.delete('/:pictureID', requireUser, deletePicture);

export default router;
