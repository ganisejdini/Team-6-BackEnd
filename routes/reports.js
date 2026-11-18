/**
 * @file reports.js
 * @description Express router for report resources.
 */
import { Router } from 'express';
import { reportController } from '../controllers/reportController.js';

const router = Router();

router.post('/', reportController.submitReport);

export default router;