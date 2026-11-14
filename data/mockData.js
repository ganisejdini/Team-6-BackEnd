/**
 * Hardcoded mock data for PinStory.
 * The data lives in memory, so it is available every time the server starts.
 * Any change (POST/PUT/DELETE) lasts until the server restarts.
 */

/** @type {Array<Object>} Users of the platform */
export const users = [
  {
    id: 'u1',
    username: 'katie',
    email: 'katie@pinstory.com',
    password: '123456',
    name: 'Katie',
    surname: 'Papadopoulou',
    dateOfBirth: '2002-05-14',
    nationality: 'Greek',
    gender: 'Female',
    profilePhoto: null,
    profileType: 'public',
  },
  {
    id: 'u2',
    username: 'maria',
    email: 'maria@pinstory.com',
    password: '123456',
    name: 'Maria',
    surname: 'Georgiou',
    dateOfBirth: '2001-09-02',
    nationality: 'Greek',
    gender: 'Female',
    profilePhoto: null,
    profileType: 'public',
  },
  {
    id: 'u3',
    username: 'orestis',
    email: 'orestis@pinstory.com',
    password: '123456',
    name: 'Orestis',
    surname: 'Nikolaou',
    dateOfBirth: '2000-01-20',
    nationality: 'Greek',
    gender: 'Male',
    profilePhoto: null,
    profileType: 'private',
  },
  {
    id: 'u4',
    username: 'anna',
    email: 'anna@pinstory.com',
    password: '123456',
    name: 'Anna',
    surname: 'Dimitriou',
    dateOfBirth: '2003-03-11',
    nationality: 'Greek',
    gender: 'Female',
    profilePhoto: null,
    profileType: 'public',
  },
  {
    id: 'u5',
    username: 'alex',
    email: 'alex@pinstory.com',
    password: '123456',
    name: 'Alex',
    surname: 'Ioannou',
    dateOfBirth: '1999-11-30',
    nationality: 'Cypriot',
    gender: 'Male',
    profilePhoto: null,
    profileType: 'public',
  },
];

/**
 * Follow relationships.
 * status: 'accepted' (active follow) or 'pending' (request to a private profile).
 * @type {Array<Object>}
 */
export const follows = [
  { followerId: 'u1', followedId: 'u2', status: 'accepted' },
  { followerId: 'u2', followedId: 'u1', status: 'accepted' },
  { followerId: 'u1', followedId: 'u3', status: 'accepted' },
  { followerId: 'u3', followedId: 'u1', status: 'accepted' },
  { followerId: 'u1', followedId: 'u4', status: 'accepted' },
  { followerId: 'u4', followedId: 'u1', status: 'accepted' },
  { followerId: 'u1', followedId: 'u5', status: 'accepted' },
  { followerId: 'u5', followedId: 'u3', status: 'pending' },
];

/** Allowed experience categories (R-25) */
export const CATEGORIES = ['cafes', 'bars', 'restaurants', 'sights', 'shopping', 'sport activities'];

/** @type {Array<Object>} Experiences (pins on the map) */
export const experiences = [
  {
    id: 'e1',
    ownerId: 'u1',
    title: 'Coffee at Hipsters',
    location: 'Hipsters, Thessaloniki',
    lat: 40.6326,
    lng: 22.9418,
    date: '2026-03-16',
    category: 'cafes',
    visibility: 'public',
    description: 'Great coffee and a cosy place to study.',
    rating: 5,
    memberIds: ['u1', 'u2'],
    createdAt: '2026-03-16T10:00:00.000Z',
  },
  {
    id: 'e2',
    ownerId: 'u1',
    title: 'Walk at the White Tower',
    location: 'White Tower, Thessaloniki',
    lat: 40.6264,
    lng: 22.9484,
    date: '2026-04-02',
    category: 'sights',
    visibility: 'public',
    description: 'Sunset walk by the sea.',
    rating: 4,
    memberIds: ['u1'],
    createdAt: '2026-04-02T18:00:00.000Z',
  },
  {
    id: 'e3',
    ownerId: 'u1',
    title: 'Dinner in Ladadika',
    location: 'Ladadika, Thessaloniki',
    lat: 40.6362,
    lng: 22.9368,
    date: '2026-05-10',
    category: 'restaurants',
    visibility: 'private',
    description: '',
    rating: 3,
    memberIds: ['u1', 'u4'],
    createdAt: '2026-05-10T21:00:00.000Z',
  },
  {
    id: 'e4',
    ownerId: 'u2',
    title: 'Basketball at the Port',
    location: 'Port of Thessaloniki',
    lat: 40.6342,
    lng: 22.9330,
    date: '2026-06-21',
    category: 'sport activities',
    visibility: 'public',
    description: 'Pickup game with friends.',
    rating: 4,
    memberIds: ['u2'],
    createdAt: '2026-06-21T17:00:00.000Z',
  },
  {
    id: 'e5',
    ownerId: 'u3',
    title: 'Drinks at Valaoritou',
    location: 'Valaoritou street, Thessaloniki',
    lat: 40.6375,
    lng: 22.9400,
    date: '2026-07-05',
    category: 'bars',
    visibility: 'public',
    description: 'Nice music and cocktails.',
    rating: 2,
    memberIds: ['u3'],
    createdAt: '2026-07-05T23:00:00.000Z',
  },
];

/** @type {Array<Object>} Pictures attached to experiences */
export const pictures = [
  { id: 'p1', experienceId: 'e1', uploaderId: 'u1', url: 'https://picsum.photos/seed/pinstory-p1/400/300', createdAt: '2026-03-16T10:05:00.000Z' },
  { id: 'p2', experienceId: 'e1', uploaderId: 'u2', url: 'https://picsum.photos/seed/pinstory-p2/400/300', createdAt: '2026-03-16T10:06:00.000Z' },
  { id: 'p3', experienceId: 'e2', uploaderId: 'u1', url: 'https://picsum.photos/seed/pinstory-p3/400/300', createdAt: '2026-04-02T18:10:00.000Z' },
  { id: 'p4', experienceId: 'e4', uploaderId: 'u2', url: 'https://picsum.photos/seed/pinstory-p4/400/300', createdAt: '2026-06-21T17:30:00.000Z' },
];

/** @type {Array<Object>} Comments on experiences */
export const comments = [
  { id: 'c1', experienceId: 'e1', userId: 'u2', text: 'Wow!!', createdAt: '2026-03-16T12:00:00.000Z' },
  { id: 'c2', experienceId: 'e1', userId: 'u4', text: 'Very nice!', createdAt: '2026-03-16T13:00:00.000Z' },
  { id: 'c3', experienceId: 'e2', userId: 'u2', text: 'Beautiful sunset!', createdAt: '2026-04-02T19:00:00.000Z' },
];

/** @type {Array<Object>} Reports for inappropriate content */
export const reports = [];

/** @type {Array<Object>} Notifications sent to users */
export const notifications = [
  { id: 'n1', recipientId: 'u3', senderId: 'u5', message: 'alex sent you a follow request', read: false, createdAt: '2026-07-06T09:00:00.000Z' },
];
