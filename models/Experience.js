/**
 * Creates an Experience object (a pin on the user's map).
 * @param {Object} props
 * @returns {Object} experience
 */
export const Experience = ({ id, ownerId, title, location, lat, lng, date, category, visibility = 'public', description = '', rating = null }) => ({
  id,
  ownerId,
  title,
  location,
  lat,
  lng,
  date,
  category,
  visibility,
  description,
  rating,
  memberIds: [ownerId],
  createdAt: new Date().toISOString(),
});
