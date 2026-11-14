import { getDb } from '../config/database.js';
import { PROFILE_TYPES } from '../config/constants.js';
import { badRequest, notFound, publicUser, unauthorized } from '../utils/helpers.js';
import { isNonEmptyString, isValidDate, isValidEmail } from '../utils/validators.js';
import { getFollowStats } from './followService.js';

/**
 * Finds a user by id or throws 404.
 * @param {string} userId
 * @returns {Object}
 */
const findUserOrThrow = (userId) => {
  const user = getDb().users.find((u) => u.id === userId);
  if (!user) throw notFound('User not found');
  return user;
};

/**
 * Mock login with e-mail and password.
 * @param {string} email
 * @param {string} password
 * @returns {Promise<Object>} the user (without password)
 */
export const login = async (email, password) => {
  if (!isNonEmptyString(email) || !isNonEmptyString(password)) throw badRequest('Email and password are required');
  const user = getDb().users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
  if (!user || user.password !== password) throw unauthorized('Wrong email or password');
  return publicUser(user);
};

/**
 * Returns a user's public profile with follow statistics.
 * @param {string} userId
 * @returns {Promise<Object>}
 */
export const getUserById = async (userId) => {
  const user = findUserOrThrow(userId);
  return { ...publicUser(user), ...getFollowStats(userId) };
};

/**
 * Updates personal information (R-21). Required: name, surname, dateOfBirth, nationality, gender.
 * @param {string} userId
 * @param {Object} data
 * @returns {Promise<Object>} updated user
 */
export const updatePersonalInfo = async (userId, data) => {
  const user = findUserOrThrow(userId);
  const required = [
    ['name', 'Name is required'],
    ['surname', 'Surname is required'],
    ['dateOfBirth', 'Age is required'],
    ['nationality', 'Nationality is required'],
    ['gender', 'Gender is required'],
  ];
  const merged = { ...user, ...data };
  const missing = required.find(([field]) => !isNonEmptyString(merged[field]));
  if (missing) throw badRequest(missing[1]);
  if (!isValidDate(merged.dateOfBirth)) throw badRequest('Date of birth must be in the format YYYY-MM-DD');
  if (data.email !== undefined && !isValidEmail(data.email)) throw badRequest('Please enter a valid email');
  const allowed = ['email', 'name', 'surname', 'dateOfBirth', 'nationality', 'gender', 'profilePhoto'];
  allowed.forEach((field) => {
    if (data[field] !== undefined) user[field] = typeof data[field] === 'string' ? data[field].trim() : data[field];
  });
  return publicUser(user);
};

/**
 * Sets the profile as public or private (R-22).
 * @param {string} userId
 * @param {string} profileType 'public' | 'private'
 * @returns {Promise<Object>} updated user
 */
export const updateProfileType = async (userId, profileType) => {
  const user = findUserOrThrow(userId);
  if (!PROFILE_TYPES.includes(profileType)) throw badRequest('profileType must be "public" or "private"');
  user.profileType = profileType;
  return publicUser(user);
};
