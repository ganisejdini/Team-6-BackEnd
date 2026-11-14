import { getDb } from '../config/database.js';
import { unauthorized } from '../utils/helpers.js';

/**
 * Simple mock authentication.
 * The frontend sends the logged-in user's id in the "x-user-id" header
 * (it gets it from POST /api/auth/login). No real tokens are used,
 * because the project works only with mock data.
 * @type {import('express').RequestHandler}
 */
export const identifyUser = (req, res, next) => {
  const userId = req.header('x-user-id');
  if (userId) {
    const user = getDb().users.find((u) => u.id === userId);
    if (user) req.currentUser = user;
  }
  next();
};

/**
 * Requires a logged-in user (x-user-id header) for the route.
 * @type {import('express').RequestHandler}
 */
export const requireUser = (req, res, next) => {
  if (!req.currentUser) return next(unauthorized('You must be logged in (missing or invalid x-user-id header)'));
  return next();
};
