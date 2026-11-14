import * as userService from '../services/userService.js';
import { asyncHandler } from '../utils/helpers.js';
import { sendSuccess } from '../utils/responses.js';

/**
 * POST /api/auth/login - mock sign in with email and password.
 */
export const login = asyncHandler(async (req, res) => {
  const user = await userService.login(req.body.email, req.body.password);
  return sendSuccess(res, user, 'Signed in successfully');
});
