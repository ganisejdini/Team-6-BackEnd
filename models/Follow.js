/**
 * Creates a Follow relationship. status is 'accepted' or 'pending'.
 * @param {Object} props
 * @returns {Object} follow
 */
export const Follow = ({ followerId, followedId, status }) => ({ followerId, followedId, status });
