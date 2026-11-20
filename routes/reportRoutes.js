/**
 * Report routes
 * @module routes/reportRoutes
 */

import { Router } from 'express';
import * as ctrl from '../controllers/reportController.js';

const router = Router();

/** POST /api/reports — report content */
router.post('/', ctrl.createReport);

export default router;
