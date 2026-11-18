/**
 * @file index.js
 * @description Central router mounting all resource routers.
 */
import { Router } from 'express';
import experienceRoutes from './experiences.js';
import userRoutes from './users.js';
import commentRoutes from './comments.js';
import reportRoutes from './reports.js';

const router = Router();

router.use('/experiences', experienceRoutes);
router.use('/users', userRoutes);
router.use('/comments', commentRoutes);
router.use('/reports', reportRoutes);

export default router;
