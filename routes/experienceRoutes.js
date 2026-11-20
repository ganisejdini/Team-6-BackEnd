/**
 * Experience routes
 * @module routes/experienceRoutes
 */

import { Router } from 'express';
import * as ctrl from '../controllers/experienceController.js';

const router = Router();

/** GET  /api/experiences — search & list */
router.get('/', ctrl.getExperiences);

/** GET  /api/experiences/:expID — get single experience */
router.get('/:expID', ctrl.getExperienceById);

/** POST /api/experiences — create experience */
router.post('/', ctrl.createExperience);

/** PUT  /api/experiences/:expID — update experience */
router.put('/:expID', ctrl.updateExperience);

/** DELETE /api/experiences/:expID — delete experience */
router.delete('/:expID', ctrl.deleteExperience);

/** POST /api/experiences/:expID/pictures — upload picture */
router.post('/:expID/pictures', ctrl.uploadPicture);

/** POST /api/experiences/:expID/comments — add comment */
router.post('/:expID/comments', ctrl.addComment);

/** POST /api/experiences/:expID/users — add participant */
router.post('/:expID/users', ctrl.addParticipant);

export default router;
