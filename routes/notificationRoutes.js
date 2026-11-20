/**
 * Notification routes
 * @module routes/notificationRoutes
 */

import { Router } from 'express';
import * as ctrl from '../controllers/notificationController.js';

const router = Router();

// Notifications are mounted via userRoutes (/api/users/:recipientID/notifications)
// This file exists for completeness; the route is handled inside userRoutes.

export default router;
