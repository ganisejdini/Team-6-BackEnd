/**
 * Auth controller
 * @module controllers/authController
 */

import * as authService from '../services/authService.js';
import { successResponse, errorResponse } from '../utils/responses.js';

/**
 * POST /api/auth/login
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return errorResponse(res, 'Email and password are required', 'Validation error');
    }
    const user = await authService.login(email, password);
    if (!user) return errorResponse(res, 'Invalid credentials', 'Authentication failed', 401);
    return successResponse(res, user, 'Login successful');
  } catch (err) {
    next(err);
  }
};
