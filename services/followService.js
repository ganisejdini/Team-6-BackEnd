import { getDb } from '../config/database.js';
import { Follow } from '../models/Follow.js';
import { badRequest, conflict, notFound, publicUser } from '../utils/helpers.js';
import { createNotification } from './notificationService.js';

/**
 * Finds a user by id or throws 404.
 * @param {string} id
 * @returns {Object}
 */
const findUserOrThrow = (id) => {
  const user = getDb().users.find((u) => u.id === id);
  if (!user) throw notFound(`User ${id} not found`);
  return user;
};

/**
 * True if followerId actively follows followedId.
 * @param {string} followerId
 * @param {string} followedId
 * @returns {boolean}
 */
export const isFollowing = (followerId, followedId) =>
  getDb().follows.some((f) => f.followerId === followerId && f.followedId === followedId && f.status === 'accepted');

/**
 * True if the two users follow each other.
 * @param {string} a
 * @param {string} b
 * @returns {boolean}
 */
export const isMutual = (a, b) => isFollowing(a, b) && isFollowing(b, a);

/**
 * Follows a user. Public profile -> accepted at once, private profile -> pending request (R-2).
 * Sends a notification to the followed user (R-9).
 * @param {string} followerId
 * @param {string} followedId
 * @returns {Promise<Object>} the follow relationship
 */
export const followUser = async (followerId, followedId) => {
  if (followerId === followedId) throw badRequest('You cannot follow yourself');
  const follower = findUserOrThrow(followerId);
  const followed = findUserOrThrow(followedId);
  const { follows } = getDb();
  if (follows.some((f) => f.followerId === followerId && f.followedId === followedId)) {
    throw conflict('You already follow this user or a request is pending');
  }
  const status = followed.profileType === 'private' ? 'pending' : 'accepted';
  const follow = Follow({ followerId, followedId, status });
  follows.push(follow);
  const msg = status === 'pending'
    ? `${follower.username} sent you a follow request`
    : `${follower.username} started following you`;
  await createNotification(followedId, followerId, msg);
  return follow;
};

/**
 * Removes a follow relationship (R-3) and notifies the unfollowed user (R-14).
 * @param {string} followedId
 * @param {string} followerId
 * @returns {Promise<void>}
 */
export const unfollowUser = async (followedId, followerId) => {
  const follower = findUserOrThrow(followerId);
  findUserOrThrow(followedId);
  const { follows } = getDb();
  const index = follows.findIndex((f) => f.followerId === followerId && f.followedId === followedId);
  if (index === -1) throw notFound('Follow relationship not found');
  follows.splice(index, 1);
  await createNotification(followedId, followerId, `${follower.username} unfollowed you`);
};

/**
 * Accepts or rejects a pending follow request (R-5).
 * @param {string} userId the private user that received the request
 * @param {string} followerId the user that sent the request
 * @param {'accept'|'reject'} action
 * @returns {Promise<Object|null>} the accepted follow, or null when rejected
 */
export const respondToFollowRequest = async (userId, followerId, action) => {
  const user = findUserOrThrow(userId);
  findUserOrThrow(followerId);
  if (!['accept', 'reject'].includes(action)) throw badRequest('action must be "accept" or "reject"');
  const { follows } = getDb();
  const index = follows.findIndex((f) => f.followerId === followerId && f.followedId === userId && f.status === 'pending');
  if (index === -1) throw notFound('Pending follow request not found');
  if (action === 'reject') {
    follows.splice(index, 1);
    return null;
  }
  follows[index].status = 'accepted';
  await createNotification(followerId, userId, `${user.username} accepted your follow request`);
  return follows[index];
};

/**
 * Returns the users that follow each other with the given user.
 * @param {string} userId
 * @returns {Promise<Object[]>}
 */
export const getMutualFollowers = async (userId) => {
  findUserOrThrow(userId);
  return getDb().users.filter((u) => u.id !== userId && isMutual(userId, u.id)).map(publicUser);
};

/**
 * Returns follower / following counts and pending requests of a user.
 * @param {string} userId
 * @returns {{followers: number, following: number, pendingRequests: Object[]}}
 */
export const getFollowStats = (userId) => {
  const { follows, users } = getDb();
  return {
    followers: follows.filter((f) => f.followedId === userId && f.status === 'accepted').length,
    following: follows.filter((f) => f.followerId === userId && f.status === 'accepted').length,
    pendingRequests: follows
      .filter((f) => f.followedId === userId && f.status === 'pending')
      .map((f) => publicUser(users.find((u) => u.id === f.followerId))),
  };
};
