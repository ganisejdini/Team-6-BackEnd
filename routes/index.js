import { Router } from 'express';
import authRoutes from './authRoutes.js';
import userRoutes from './userRoutes.js';
import experienceRoutes from './experienceRoutes.js';
import commentRoutes from './commentRoutes.js';
import pictureRoutes from './pictureRoutes.js';
import reportRoutes from './reportRoutes.js';
import { getCategories } from '../controllers/experienceController.js';
import { sendSuccess } from '../utils/responses.js';

const router = Router();

router.get('/', (req, res) => sendSuccess(res, { name: 'PinStory API', version: '1.0.0' }, 'PinStory backend is running'));
router.get('/categories', getCategories);
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/experiences', experienceRoutes);
router.use('/comments', commentRoutes);
router.use('/pictures', pictureRoutes);
router.use('/reports', reportRoutes);

export default router;
