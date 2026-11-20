/**
 * Auth routes
 * @module routes/authRoutes
 */

import { Router } from 'express';
import * as ctrl from '../controllers/authController.js';

const router = Router();

/** POST /api/auth/login — simple login */
router.post('/login', ctrl.login);

export default router;
