/**
 * Creates a User object (plain JavaScript object, no database).
 * @param {Object} props
 * @returns {Object} user
 */
export const User = ({ id, username, email, password, name = '', surname = '', dateOfBirth = '', nationality = '', gender = '', profilePhoto = null, profileType = 'public' }) => ({
  id, username, email, password, name, surname, dateOfBirth, nationality, gender, profilePhoto, profileType,
});
