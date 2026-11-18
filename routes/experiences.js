/**
 * @file experiences.js
 * @description Express router for experience resources.
 */
import { Router } from 'express';
import { experienceController } from '../controllers/experienceController.js';
import { validateExperienceCreation } from '../middleware/validation.js';

const router = Router();

router.get('/', experienceController.getExperiences);
router.post('/', validateExperienceCreation, experienceController.addExperience);
router.put('/:expID', experienceController.updateExperience);
router.delete('/:expID', experienceController.deleteExperience);
router.post('/:expID/pictures', experienceController.uploadPicture);
router.post('/:expID/comments', experienceController.addComment);
router.post('/:expID/users', experienceController.addMutualUser);

export default router;