/**
 * @file validation.js
 * @description Request validation middleware.
 */
import { sendResponse } from '../utils/responses.js';

/**
 * Validates experience creation payload.
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 * @param {import('express').NextFunction} next 
 */
export const validateExperienceCreation = (req, res, next) => {
  const { title, location, date } = req.body;
  if (!location || !date) {
    return sendResponse(res, 400, false, null, 'Please fill in all fields for your experience!', 'Missing required fields: location and date');
  }
  next();
};

/**
 * Validates user profile registration/update payload.
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 * @param {import('express').NextFunction} next 
 */
export const validateUserProfile = (req, res, next) => {
  const { name, surname } = req.body;
  if (name !== undefined && !name.trim()) {
    return sendResponse(res, 400, false, null, 'Name is required', 'Validation Error');
  }
  if (surname !== undefined && !surname.trim()) {
    return sendResponse(res, 400, false, null, 'Surname is required', 'Validation Error');
  }
  next();
};