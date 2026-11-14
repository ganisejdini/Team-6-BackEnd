/**
 * Application-wide constants.
 */
export const PORT = Number(process.env.PORT) || 3001;
export const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';
export const VISIBILITY = ['public', 'private'];
export const PROFILE_TYPES = ['public', 'private'];
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png'];
export const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2 MB
