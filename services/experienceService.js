/**
 * Experience service — business logic for experiences
 * @module services/experienceService
 */

import { experiences, pictures, comments, followers } from '../data/mockData.js';
import { generateId, now } from '../utils/helpers.js';

/**
 * Get all experiences, with optional keyword search, ID lookup, and rating sort
 * @param {Object} query
 * @returns {Promise<Object[]>}
 */
export const getAllExperiences = async ({ keyword, experienceID, sortByRating }) => {
  let result = [...experiences];

  if (experienceID) {
    result = result.filter((e) => e.id === experienceID);
  }

  if (keyword) {
    const kw = keyword.toLowerCase();
    result = result.filter(
      (e) =>
        e.title.toLowerCase().includes(kw) ||
        e.description.toLowerCase().includes(kw) ||
        e.location.toLowerCase().includes(kw) ||
        e.category.toLowerCase().includes(kw)
    );
  }

  if (sortByRating === 'true' || sortByRating === true) {
    result.sort((a, b) => b.rating - a.rating);
  }

  return result;
};

/**
 * Get a single experience by ID with populated comments and pictures
 * @param {string} expID
 * @returns {Promise<Object|null>}
 */
export const getExperienceById = async (expID) => {
  const exp = experiences.find((e) => e.id === expID);
  if (!exp) return null;

  const expPictures = pictures.filter((p) => p.experienceId === expID);
  const expComments = comments.filter((c) => c.experienceId === expID);

  return {
    ...exp,
    pictures: expPictures,
    comments: expComments
  };
};

/**
 * Create a new experience
 * @param {Object} data
 * @returns {Promise<Object>}
 */
export const createExperience = async (data) => {
  const newExp = {
    id: generateId(),
    title: data.title,
    location: data.location || '',
    date: data.date || now(),
    visibility: data.visibility || 'public',
    category: data.category || 'activities',
    description: data.description || '',
    rating: data.rating || 0,
    creatorId: data.creatorId || null,
    participants: data.participants || [],
    createdAt: now()
  };
  experiences.push(newExp);
  return newExp;
};

/**
 * Update an existing experience by ID
 * @param {string} expID
 * @param {Object} data
 * @returns {Promise<Object|null>}
 */
export const updateExperience = async (expID, data) => {
  const idx = experiences.findIndex((e) => e.id === expID);
  if (idx === -1) return null;

  if (data.description !== undefined) experiences[idx].description = data.description;
  if (data.title !== undefined) experiences[idx].title = data.title;
  if (data.location !== undefined) experiences[idx].location = data.location;
  if (data.visibility !== undefined) experiences[idx].visibility = data.visibility;
  if (data.category !== undefined) experiences[idx].category = data.category;
  if (data.rating !== undefined) experiences[idx].rating = data.rating;

  return experiences[idx];
};

/**
 * Delete an experience by ID
 * @param {string} expID
 * @returns {Promise<boolean>}
 */
export const deleteExperience = async (expID) => {
  const idx = experiences.findIndex((e) => e.id === expID);
  if (idx === -1) return false;
  experiences.splice(idx, 1);
  return true;
};

/**
 * Upload a picture to an experience
 * @param {string} expID
 * @param {Object} data
 * @returns {Promise<Object|null>}
 */
export const addPicture = async (expID, data) => {
  const exp = experiences.find((e) => e.id === expID);
  if (!exp) return null;

  const pic = {
    id: data.pictureID || generateId(),
    filename: data.pictureFile || 'uploaded_image.jpg',
    url: `https://pinstory.example.com/uploads/${data.pictureFile || 'uploaded_image.jpg'}`,
    experienceId: expID,
    uploadedBy: data.uploadedBy || null,
    createdAt: now()
  };
  pictures.push(pic);
  return pic;
};

/**
 * Add a comment to an experience
 * @param {string} expID
 * @param {Object} data
 * @returns {Promise<Object|null>}
 */
export const addComment = async (expID, data) => {
  const exp = experiences.find((e) => e.id === expID);
  if (!exp) return null;

  const comment = {
    id: data.commentID || generateId(),
    text: data.text,
    userId: data.userID,
    experienceId: expID,
    createdAt: now()
  };
  comments.push(comment);
  return comment;
};

/**
 * Add a mutual follower (participant) to an experience
 * @param {string} expID
 * @param {string} userID
 * @returns {Promise<Object|null>}
 */
export const addParticipant = async (expID, userID) => {
  const exp = experiences.find((e) => e.id === expID);
  if (!exp) return null;

  if (!exp.participants.includes(userID)) {
    exp.participants.push(userID);
  }
  return exp;
};
