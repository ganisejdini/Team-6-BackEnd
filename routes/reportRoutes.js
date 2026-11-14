import { Router } from 'express';
import { createReport } from '../controllers/reportController.js';
import { requireUser } from '../middleware/auth.js';
import { requireFields } from '../middleware/validation.js';

const router = Router();

router.post('/', requireUser, requireFields(['reason'], 'Please write the reason for reporting'), createReport);

export default router;
