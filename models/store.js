import { randomUUID } from 'node:crypto';

/** Initialize a profile without credentials. */
export function newProfile({ id = randomUUID(), name, surname, email }) {
  return {
    id,
    name,
    surname,
    email,
    following: [],
    profileType: 'public',
    dateOfBirth: '',
    nationality: '',
    gender: '',
    photo: '',
    requests: [],
    notifications: [],
  };
}

function profile(id, name, surname, following, profileType = 'public') {
  return {
    ...newProfile({ id, name, surname, email: id + '@pinstory.example' }),
    following,
    profileType,
    dateOfBirth: '2002-01-15',
    nationality: 'Greek',
  };
}

export const users = [
  profile('katie', 'Katie', 'Pappas', ['maria', 'alex']),
  profile('maria', 'Maria', 'Petrou', ['katie']),
  profile('alex', 'Alex', 'Lambrou', [], 'private'),
];
export const sessions = new Map();
export const reports = [];
/** Initialize the editable parts of every experience. */
export function newExperience(fields) {
  return {
    id: randomUUID(),
    members: [],
    pictures: [],
    comments: [],
    ratings: {},
    description: '',
    ...fields,
  };
}
export const experiences = [
  newExperience({
    id: 'coffee',
    owner: 'katie',
    title: 'Morning at the café',
    location: 'Iktinou, Thessaloniki',
    date: '2026-03-16',
    category: 'Coffee',
    visibility: 'public',
    lat: 40.6313,
    lng: 22.9455,
    description: 'A quiet table, a good coffee and the whole morning ahead.',
    ratings: { maria: 5 },
    pictures: [{ id: 'cafe-interior', owner: 'katie', url: '/media/cafe.jpg' }],
    comments: [
      { id: 'coffee-note', owner: 'maria', text: 'What a lovely spot!' },
    ],
  }),
  newExperience({
    id: 'waterfront',
    owner: 'maria',
    title: 'Walk along the waterfront',
    location: 'White Tower, Thessaloniki',
    date: '2026-03-18',
    category: 'Activities',
    visibility: 'public',
    lat: 40.6264,
    lng: 22.9484,
    ratings: { katie: 4 },
  }),
];
/** Public directory entry, with relationship flags relative to the viewer. */
export function directoryEntry(person, viewer) {
  const { id, name, surname, profileType, photo } = person;
  return {
    id,
    name,
    surname,
    profileType,
    photo,
    follows: viewer.following.includes(id),
    mutual:
      viewer.following.includes(id) && person.following.includes(viewer.id),
    pending: person.requests.includes(viewer.id),
  };
}
