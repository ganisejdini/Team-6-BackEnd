import { getDb } from '../config/database.js';
import { Picture } from '../models/Picture.js';
import { badRequest, forbidden, generateId, notFound } from '../utils/helpers.js';
import { findExperienceOrThrow } from './experienceService.js';

/**
 * Uploads a picture to an experience (R-1, R-6).
 * Only the owner and users added to the experience can upload.
 * The image is stored in memory as a data URL so the frontend can show it.
 * @param {string} expId
 * @param {Object} file multer file (buffer, mimetype)
 * @param {string} uploaderId
 * @returns {Promise<Object>} the new picture
 */
export const addPicture = async (expId, file, uploaderId) => {
  const exp = findExperienceOrThrow(expId);
  if (!exp.memberIds.includes(uploaderId)) throw forbidden('Only users in this experience can upload pictures');
  if (!file) throw badRequest('Please select a picture (.jpg or .png)');
  const url = `data:${file.mimetype};base64,${file.buffer.toString('base64')}`;
  const picture = Picture({ id: generateId('p'), experienceId: expId, uploaderId, url });
  getDb().pictures.push(picture);
  return picture;
};

/**
 * Deletes a picture (R-12). The uploader or the experience owner can delete it.
 * @param {string} pictureId
 * @param {string} userId
 * @returns {Promise<void>}
 */
export const deletePicture = async (pictureId, userId) => {
  const { pictures } = getDb();
  const index = pictures.findIndex((p) => p.id === pictureId);
  if (index === -1) throw notFound('Picture not found');
  const picture = pictures[index];
  const exp = findExperienceOrThrow(picture.experienceId);
  if (picture.uploaderId !== userId && exp.ownerId !== userId) throw forbidden('You can only delete your own pictures');
  pictures.splice(index, 1);
};
