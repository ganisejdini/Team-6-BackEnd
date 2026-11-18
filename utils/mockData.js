/**
 * @file mockData.js
 * @description Initial mock data store for in-memory operations.
 */

export const mockUsers = [
  { userID: 'user-1', name: 'Artemis', surname: 'Vasilakou', email: 'artemis@example.com', profileType: 'public', followers: ['user-2'], following: ['user-2'], pendingRequests: [] },
  { userID: 'user-2', name: 'Nikos', surname: 'Papadopoulos', email: 'nikos@example.com', profileType: 'private', followers: ['user-1'], following: ['user-1'], pendingRequests: [] },
  { userID: 'user-3', name: 'Maria', surname: 'Ioannou', email: 'maria@example.com', profileType: 'public', followers: [], following: [], pendingRequests: [] }
];

export const mockExperiences = [
  { expID: 'exp-1', title: 'Sunset at Acropolis', location: 'Athens', date: '2026-06-15', visibility: 'public', category: 'sights', rating: 5, description: 'Breathtaking view of the Parthenon.', pictureID: 'pic-1', pictureFile: 'acropolis.jpg', addedUsers: ['user-2'] },
  { expID: 'exp-2', title: 'Coffee by the Sea', location: 'Thessaloniki', date: '2026-07-01', visibility: 'public', category: 'cafes', rating: 4, description: 'Relaxing seaside coffee.', pictureID: 'pic-2', pictureFile: 'sea.png', addedUsers: [] }
];

export const mockComments = [
  { commentID: 'comm-1', expID: 'exp-1', userID: 'user-2', text: 'Amazing experience!' }
];

export const mockReports = [];
export const mockNotifications = [];