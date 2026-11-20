/**
 * User service — business logic for users & followers
 * @module services/userService
 */

import { users, followers } from '../data/mockData.js';
import { generateId, now } from '../utils/helpers.js';

/**
 * Get all users
 * @returns {Promise<Object[]>}
 */
export const getAllUsers = async () => {
  return users.map(({ password, ...u }) => u);
};

/**
 * Get a single user by ID (without password)
 * @param {string} userID
 * @returns {Promise<Object|null>}
 */
export const getUserById = async (userID) => {
  const user = users.find((u) => u.id === userID);
  if (!user) return null;
  const { password, ...safe } = user;
  return safe;
};

/**
 * Update user personal information
 * @param {string} userID
 * @param {Object} data
 * @returns {Promise<Object|null>}
 */
export const updateUser = async (userID, data) => {
  const idx = users.findIndex((u) => u.id === userID);
  if (idx === -1) return null;

  if (data.email !== undefined) users[idx].email = data.email;
  if (data.name !== undefined) users[idx].name = data.name;
  if (data.surname !== undefined) users[idx].surname = data.surname;

  const { password, ...safe } = users[idx];
  return safe;
};

/**
 * Follow a user
 * @param {string} followedID
 * @param {string} followerID
 * @returns {Promise<Object>}
 */
export const followUser = async (followedID, followerID) => {
  const existing = followers.find(
    (f) => f.followerId === followerID && f.followedId === followedID
  );
  if (existing) return existing;

  const followed = users.find((u) => u.id === followedID);
  const status = followed && followed.profileType === 'private' ? 'pending' : 'accepted';

  const record = {
    id: generateId(),
    followerId: followerID,
    followedId: followedID,
    status,
    createdAt: now()
  };
  followers.push(record);
  return record;
};

/**
 * Unfollow a user
 * @param {string} followedID
 * @param {string} followerID
 * @returns {Promise<boolean>}
 */
export const unfollowUser = async (followedID, followerID) => {
  const idx = followers.findIndex(
    (f) => f.followerId === followerID && f.followedId === followedID
  );
  if (idx === -1) return false;
  followers.splice(idx, 1);
  return true;
};

/**
 * Accept or reject a follow request
 * @param {string} userID
 * @param {string} followerID
 * @param {string} action — 'accepted' or 'rejected'
 * @returns {Promise<Object|null>}
 */
export const handleFollowRequest = async (userID, followerID, action) => {
  const record = followers.find(
    (f) => f.followerId === followerID && f.followedId === userID && f.status === 'pending'
  );
  if (!record) return null;
  record.status = action;
  return record;
};
