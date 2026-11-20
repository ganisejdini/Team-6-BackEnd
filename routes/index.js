/**
 * Central route aggregator
 * @module routes/index
 */

import { Router } from 'express';
import experienceRoutes from './experienceRoutes.js';
import userRoutes from './userRoutes.js';
import commentRoutes from './commentRoutes.js';
import reportRoutes from './reportRoutes.js';
import authRoutes from './authRoutes.js';

const router = Router();

router.use('/experiences', experienceRoutes);
router.use('/users', userRoutes);
router.use('/comments', commentRoutes);
router.use('/reports', reportRoutes);
router.use('/auth', authRoutes);

export default router;
