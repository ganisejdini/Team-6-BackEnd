import { getDb } from '../config/database.js';
import { VISIBILITY } from '../config/constants.js';
import { Experience } from '../models/Experience.js';
import { badRequest, forbidden, generateId, notFound, publicUser } from '../utils/helpers.js';
import { isNonEmptyString, isValidDate, isValidRating } from '../utils/validators.js';
import { isFollowing } from './followService.js';
import { createNotification } from './notificationService.js';

/** Center of Thessaloniki, used when a new experience has no coordinates. */
const DEFAULT_CENTER = { lat: 40.6401, lng: 22.9444 };

/**
 * Finds an experience by id or throws 404.
 * @param {string} expId
 * @returns {Object}
 */
export const findExperienceOrThrow = (expId) => {
  const exp = getDb().experiences.find((e) => e.id === expId);
  if (!exp) throw notFound('Experience not found');
  return exp;
};

/**
 * Decides if a viewer can see an experience (R-10, R-22).
 * - owner and added members always see it
 * - private experiences: only owner and members
 * - public experiences: everyone if the owner's profile is public,
 *   otherwise only the owner's followers
 * @param {Object} exp
 * @param {string|undefined} viewerId
 * @returns {boolean}
 */
export const canView = (exp, viewerId) => {
  if (viewerId && exp.memberIds.includes(viewerId)) return true;
  if (exp.visibility === 'private') return false;
  const owner = getDb().users.find((u) => u.id === exp.ownerId);
  if (owner?.profileType === 'public') return true;
  return Boolean(viewerId && isFollowing(viewerId, exp.ownerId));
};

/**
 * Adds owner info and counts to an experience for list views.
 * @param {Object} exp
 * @returns {Object}
 */
const toSummary = (exp) => {
  const { users, pictures, comments } = getDb();
  const owner = users.find((u) => u.id === exp.ownerId);
  const expPictures = pictures.filter((p) => p.experienceId === exp.id);
  return {
    ...exp,
    owner: owner ? { id: owner.id, username: owner.username, name: owner.name, surname: owner.surname } : null,
    pictureCount: expPictures.length,
    coverPicture: expPictures[0]?.url || null,
    commentCount: comments.filter((c) => c.experienceId === exp.id).length,
  };
};

/**
 * Searches and lists experiences (R-7, R-8).
 * @param {Object} query
 * @param {string} [query.keyword] text to search in title, location, category, owner
 * @param {string} [query.experienceID] return only this experience
 * @param {string} [query.category] filter by category
 * @param {string} [query.ownerID] filter by owner
 * @param {boolean} [query.sortByRating] sort by rating, descending
 * @param {string} [viewerId] logged-in user
 * @returns {Promise<Object[]>}
 */
export const listExperiences = async ({ keyword, experienceID, category, ownerID, sortByRating }, viewerId) => {
  const { users, experiences } = getDb();
  let result = experiences.filter((e) => canView(e, viewerId));
  if (experienceID) result = result.filter((e) => e.id === experienceID);
  if (ownerID) result = result.filter((e) => e.ownerId === ownerID);
  if (category) result = result.filter((e) => e.category === category);
  if (isNonEmptyString(keyword)) {
    const k = keyword.trim().toLowerCase();
    result = result.filter((e) => {
      const owner = users.find((u) => u.id === e.ownerId);
      return [e.title, e.location, e.category, owner?.username, owner?.name, owner?.surname]
        .some((field) => field && field.toLowerCase().includes(k));
    });
  }
  if (sortByRating) {
    result = [...result].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
  } else {
    result = [...result].sort((a, b) => b.date.localeCompare(a.date));
  }
  return result.map(toSummary);
};

/**
 * Returns full details of one experience: pictures, members, comments.
 * @param {string} expId
 * @param {string} [viewerId]
 * @returns {Promise<Object>}
 */
export const getExperienceDetails = async (expId, viewerId) => {
  const exp = findExperienceOrThrow(expId);
  if (!canView(exp, viewerId)) throw forbidden('You do not have access to this experience');
  const { users, pictures, comments } = getDb();
  const userInfo = (id) => {
    const u = users.find((x) => x.id === id);
    return u ? { id: u.id, username: u.username, name: u.name, surname: u.surname, profilePhoto: u.profilePhoto } : null;
  };
  return {
    ...toSummary(exp),
    members: exp.memberIds.map(userInfo).filter(Boolean),
    pictures: pictures.filter((p) => p.experienceId === exp.id),
    comments: comments
      .filter((c) => c.experienceId === exp.id)
      .map((c) => ({ ...c, user: userInfo(c.userId) })),
  };
};

/**
 * Creates a new experience (R-24, R-25, R-10).
 * @param {Object} data title, location, date, category, visibility, lat, lng, description
 * @param {string} ownerId
 * @returns {Promise<Object>}
 */
export const createExperience = async (data, ownerId) => {
  const { CATEGORIES, experiences } = getDb();
  const { location, date, category } = data;
  if (!isNonEmptyString(location) || !isNonEmptyString(date)) {
    throw badRequest('Please fill in all fields for your experience!');
  }
  if (!isValidDate(date)) throw badRequest('Date must be in the format YYYY-MM-DD');
  if (!CATEGORIES.includes(category)) throw badRequest(`Please select a category: ${CATEGORIES.join(', ')}`);
  const visibility = data.visibility ?? 'public';
  if (!VISIBILITY.includes(visibility)) throw badRequest('visibility must be "public" or "private"');
  const hasCoords = Number.isFinite(Number(data.lat)) && Number.isFinite(Number(data.lng)) && data.lat !== '' && data.lng !== '' && data.lat != null && data.lng != null;
  const exp = Experience({
    id: generateId('e'),
    ownerId,
    title: isNonEmptyString(data.title) ? data.title.trim() : location.trim(),
    location: location.trim(),
    lat: hasCoords ? Number(data.lat) : DEFAULT_CENTER.lat + (Math.random() - 0.5) * 0.02,
    lng: hasCoords ? Number(data.lng) : DEFAULT_CENTER.lng + (Math.random() - 0.5) * 0.02,
    date,
    category,
    visibility,
    description: isNonEmptyString(data.description) ? data.description.trim() : '',
  });
  experiences.push(exp);
  return toSummary(exp);
};

/**
 * Updates an experience. Only the owner can edit (R-11, R-26, R-27).
 * @param {string} expId
 * @param {Object} data title, location, date, category, visibility, description, rating
 * @param {string} userId
 * @returns {Promise<Object>}
 */
export const updateExperience = async (expId, data, userId) => {
  const { CATEGORIES } = getDb();
  const exp = findExperienceOrThrow(expId);
  if (exp.ownerId !== userId) throw forbidden('You can only edit your own experiences');
  if (data.date !== undefined && !isValidDate(data.date)) throw badRequest('Date must be in the format YYYY-MM-DD');
  if (data.category !== undefined && !CATEGORIES.includes(data.category)) throw badRequest('Invalid category');
  if (data.visibility !== undefined && !VISIBILITY.includes(data.visibility)) throw badRequest('Invalid visibility');
  if (data.rating !== undefined && data.rating !== null && !isValidRating(data.rating)) throw badRequest('Rating must be from 1 to 5');
  if (data.location !== undefined && !isNonEmptyString(data.location)) throw badRequest('Location cannot be empty');
  ['title', 'location', 'date', 'category', 'visibility', 'description'].forEach((f) => {
    if (data[f] !== undefined) exp[f] = typeof data[f] === 'string' ? data[f].trim() : data[f];
  });
  if (data.rating !== undefined) exp.rating = data.rating === null ? null : Number(data.rating);
  return getExperienceDetails(expId, userId);
};

/**
 * Deletes an experience with its pictures and comments (R-12). Owner only.
 * @param {string} expId
 * @param {string} userId
 * @returns {Promise<void>}
 */
export const deleteExperience = async (expId, userId) => {
  const db = getDb();
  const exp = findExperienceOrThrow(expId);
  if (exp.ownerId !== userId) throw forbidden('You can only delete your own experiences');
  db.experiences.splice(db.experiences.indexOf(exp), 1);
  for (const list of [db.pictures, db.comments]) {
    for (let i = list.length - 1; i >= 0; i -= 1) if (list[i].experienceId === expId) list.splice(i, 1);
  }
};

/**
 * Adds a mutual follower to an experience (R-13). Only the owner can add.
 * @param {string} expId
 * @param {string} userToAddId
 * @param {string} ownerId
 * @returns {Promise<Object>} updated experience details
 */
export const addMemberToExperience = async (expId, userToAddId, ownerId) => {
  const { users } = getDb();
  const exp = findExperienceOrThrow(expId);
  if (exp.ownerId !== ownerId) throw forbidden('Only the creator can add users to this experience');
  const userToAdd = users.find((u) => u.id === userToAddId);
  if (!userToAdd) throw notFound('User not found');
  if (exp.memberIds.includes(userToAddId)) throw badRequest('User is already in this experience');
  if (!isFollowing(ownerId, userToAddId)) throw badRequest('You cannot add users who you dont follow');
  if (!isFollowing(userToAddId, ownerId)) throw badRequest('You can only add users who follow you back');
  exp.memberIds.push(userToAddId);
  const owner = users.find((u) => u.id === ownerId);
  await createNotification(userToAddId, ownerId, `${owner.username} added you to "${exp.title}"`);
  return getExperienceDetails(expId, ownerId);
};

/**
 * Lists the users of an experience (for convenience).
 * @param {string} expId
 * @returns {Object[]}
 */
export const getExperienceMembers = (expId) => {
  const exp = findExperienceOrThrow(expId);
  return getDb().users.filter((u) => exp.memberIds.includes(u.id)).map(publicUser);
};
