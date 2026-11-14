import multer from 'multer';
import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_SIZE } from '../config/constants.js';
import { badRequest } from '../utils/helpers.js';

/**
 * Multer middleware for picture uploads (field "pictureFile").
 * Files are kept in memory and only .jpg / .png images are accepted.
 */
export const uploadPicture = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_IMAGE_SIZE },
  fileFilter: (req, file, cb) => {
    if (ALLOWED_IMAGE_TYPES.includes(file.mimetype)) return cb(null, true);
    return cb(badRequest('Invalid file format. Please upload a picture.'));
  },
}).single('pictureFile');
