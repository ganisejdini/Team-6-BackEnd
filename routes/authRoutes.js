import { Router } from 'express';
import { login } from '../controllers/authController.js';
import { requireFields } from '../middleware/validation.js';

const router = Router();

router.post('/login', requireFields(['email', 'password'], 'Email and password are required'), login);

export default router;
