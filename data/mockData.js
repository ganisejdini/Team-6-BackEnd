/**
 * Mock data for PinStory — Greek-themed realistic data
 * @module data/mockData
 */

// ─── USERS ───────────────────────────────────────────────
export const users = [
  {
    id: 'user-1',
    email: 'katie@example.com',
    password: 'password123',
    name: 'Katie',
    surname: 'Papadopoulou',
    dateOfBirth: '1998-03-15',
    nationality: 'Greek',
    gender: 'female',
    profilePhoto: 'https://pinstory.example.com/photos/katie.jpg',
    profileType: 'public',
    createdAt: '2024-01-10T10:00:00.000Z'
  },
  {
    id: 'user-2',
    email: 'maria@example.com',
    password: 'password123',
    name: 'Maria',
    surname: 'Georgiou',
    dateOfBirth: '1997-07-22',
    nationality: 'Greek',
    gender: 'female',
    profilePhoto: 'https://pinstory.example.com/photos/maria.jpg',
    profileType: 'public',
    createdAt: '2024-01-12T09:30:00.000Z'
  },
  {
    id: 'user-3',
    email: 'orestis@example.com',
    password: 'password123',
    name: 'Orestis',
    surname: 'Nikolaidis',
    dateOfBirth: '1996-11-05',
    nationality: 'Greek',
    gender: 'male',
    profilePhoto: 'https://pinstory.example.com/photos/orestis.jpg',
    profileType: 'private',
    createdAt: '2024-01-15T14:00:00.000Z'
  },
  {
    id: 'user-4',
    email: 'anna@example.com',
    password: 'password123',
    name: 'Anna',
    surname: 'Dimitriou',
    dateOfBirth: '1999-05-30',
    nationality: 'Greek',
    gender: 'female',
    profilePhoto: 'https://pinstory.example.com/photos/anna.jpg',
    profileType: 'public',
    createdAt: '2024-02-01T08:15:00.000Z'
  },
  {
    id: 'user-5',
    email: 'alex@example.com',
    password: 'password123',
    name: 'Alex',
    surname: 'Karagiannis',
    dateOfBirth: '1995-09-18',
    nationality: 'Greek',
    gender: 'male',
    profilePhoto: 'https://pinstory.example.com/photos/alex.jpg',
    profileType: 'public',
    createdAt: '2024-02-05T11:00:00.000Z'
  },
  {
    id: 'user-6',
    email: 'thodoris@example.com',
    password: 'password123',
    name: 'Thodoris',
    surname: 'Skepas',
    dateOfBirth: '1994-01-20',
    nationality: 'Greek',
    gender: 'male',
    profilePhoto: 'https://pinstory.example.com/photos/thodoris.jpg',
    profileType: 'public',
    createdAt: '2024-02-10T16:45:00.000Z'
  },
  {
    id: 'user-7',
    email: 'ioanna@example.com',
    password: 'password123',
    name: 'Ioanna',
    surname: 'Spanou',
    dateOfBirth: '2000-12-08',
    nationality: 'Greek',
    gender: 'female',
    profilePhoto: 'https://pinstory.example.com/photos/ioanna.jpg',
    profileType: 'private',
    createdAt: '2024-02-14T13:20:00.000Z'
  },
  {
    id: 'user-8',
    email: 'stelios@example.com',
    password: 'password123',
    name: 'Stelios',
    surname: 'Kapos',
    dateOfBirth: '1993-06-25',
    nationality: 'Greek',
    gender: 'male',
    profilePhoto: 'https://pinstory.example.com/photos/stelios.jpg',
    profileType: 'public',
    createdAt: '2024-03-01T07:00:00.000Z'
  }
];

// ─── EXPERIENCES ─────────────────────────────────────────
export const experiences = [
  {
    id: 'exp-1',
    title: 'Morning coffee at Hipsters',
    location: 'Hipsters Cafe, Thessaloniki',
    date: '2024-04-10',
    visibility: 'public',
    category: 'coffee',
    description: 'Amazing specialty coffee in the heart of Thessaloniki. The baristas really know their craft!',
    rating: 5,
    creatorId: 'user-1',
    participants: ['user-2'],
    createdAt: '2024-04-10T09:30:00.000Z'
  },
  {
    id: 'exp-2',
    title: 'Sunset at the White Tower',
    location: 'White Tower, Thessaloniki',
    date: '2024-04-12',
    visibility: 'public',
    category: 'sights',
    description: 'Watched the most breathtaking sunset from the White Tower promenade. The Thermaic Gulf was glowing!',
    rating: 5,
    creatorId: 'user-2',
    participants: ['user-1', 'user-3'],
    createdAt: '2024-04-12T18:45:00.000Z'
  },
  {
    id: 'exp-3',
    title: 'Walk around Aristotelous Square',
    location: 'Aristotelous Square, Thessaloniki',
    date: '2024-04-15',
    visibility: 'public',
    category: 'activities',
    description: 'Street musicians, lovely architecture, and great people-watching. Got a bougatsa from a nearby bakery!',
    rating: 4,
    creatorId: 'user-3',
    participants: ['user-5'],
    createdAt: '2024-04-15T16:00:00.000Z'
  },
  {
    id: 'exp-4',
    title: 'Night out at Ladadika',
    location: 'Ladadika, Thessaloniki',
    date: '2024-04-20',
    visibility: 'public',
    category: 'bars',
    description: 'Pub crawl through Ladadika district. Great cocktails at every stop. The vibe is unmatched!',
    rating: 4,
    creatorId: 'user-5',
    participants: ['user-3', 'user-6'],
    createdAt: '2024-04-20T22:00:00.000Z'
  },
  {
    id: 'exp-5',
    title: 'Fresh seafood at Nea Paralia',
    location: 'Nea Paralia, Thessaloniki',
    date: '2024-04-25',
    visibility: 'public',
    category: 'restaurants',
    description: 'Incredible fresh fish taverna right on the waterfront. The grilled octopus was the best I ever had.',
    rating: 5,
    creatorId: 'user-4',
    participants: ['user-7'],
    createdAt: '2024-04-25T13:30:00.000Z'
  },
  {
    id: 'exp-6',
    title: 'Shopping at Tsimiski Street',
    location: 'Tsimiski Street, Thessaloniki',
    date: '2024-05-01',
    visibility: 'private',
    category: 'shopping',
    description: 'Found some amazing vintage clothing shops along Tsimiski. Great deals!',
    rating: 3,
    creatorId: 'user-7',
    participants: [],
    createdAt: '2024-05-01T11:00:00.000Z'
  },
  {
    id: 'exp-7',
    title: 'Morning jog at Nea Paralia',
    location: 'Nea Paralia waterfront, Thessaloniki',
    date: '2024-05-05',
    visibility: 'public',
    category: 'sports',
    description: 'Perfect running route along the seafront. 5 km of pure Mediterranean breeze!',
    rating: 4,
    creatorId: 'user-6',
    participants: ['user-8'],
    createdAt: '2024-05-05T07:00:00.000Z'
  }
];

// ─── COMMENTS ────────────────────────────────────────────
export const comments = [
  {
    id: 'comment-1',
    text: 'This place is amazing! I go there every morning!',
    userId: 'user-2',
    experienceId: 'exp-1',
    createdAt: '2024-04-10T10:15:00.000Z'
  },
  {
    id: 'comment-2',
    text: 'The latte art was incredible 🎨',
    userId: 'user-4',
    experienceId: 'exp-1',
    createdAt: '2024-04-10T12:00:00.000Z'
  },
  {
    id: 'comment-3',
    text: 'Best sunset spot in the city, hands down!',
    userId: 'user-1',
    experienceId: 'exp-2',
    createdAt: '2024-04-12T19:30:00.000Z'
  },
  {
    id: 'comment-4',
    text: 'I need to visit Ladadika next time I am in Thessaloniki!',
    userId: 'user-8',
    experienceId: 'exp-4',
    createdAt: '2024-04-21T08:00:00.000Z'
  },
  {
    id: 'comment-5',
    text: 'That octopus looks delicious 😋',
    userId: 'user-6',
    experienceId: 'exp-5',
    createdAt: '2024-04-25T15:00:00.000Z'
  },
  {
    id: 'comment-6',
    text: 'What a lovely experience, Aristotelous is magical!',
    userId: 'user-7',
    experienceId: 'exp-3',
    createdAt: '2024-04-16T09:00:00.000Z'
  }
];

// ─── PICTURES ────────────────────────────────────────────
export const pictures = [
  {
    id: 'pic-1',
    filename: 'hipsters_latte.jpg',
    url: 'https://pinstory.example.com/uploads/hipsters_latte.jpg',
    experienceId: 'exp-1',
    uploadedBy: 'user-1',
    createdAt: '2024-04-10T09:35:00.000Z'
  },
  {
    id: 'pic-2',
    filename: 'white_tower_sunset.jpg',
    url: 'https://pinstory.example.com/uploads/white_tower_sunset.jpg',
    experienceId: 'exp-2',
    uploadedBy: 'user-2',
    createdAt: '2024-04-12T18:50:00.000Z'
  },
  {
    id: 'pic-3',
    filename: 'aristotelous_square.jpg',
    url: 'https://pinstory.example.com/uploads/aristotelous_square.jpg',
    experienceId: 'exp-3',
    uploadedBy: 'user-3',
    createdAt: '2024-04-15T16:15:00.000Z'
  },
  {
    id: 'pic-4',
    filename: 'ladadika_night.jpg',
    url: 'https://pinstory.example.com/uploads/ladadika_night.jpg',
    experienceId: 'exp-4',
    uploadedBy: 'user-5',
    createdAt: '2024-04-20T23:00:00.000Z'
  },
  {
    id: 'pic-5',
    filename: 'seafood_paralia.jpg',
    url: 'https://pinstory.example.com/uploads/seafood_paralia.jpg',
    experienceId: 'exp-5',
    uploadedBy: 'user-4',
    createdAt: '2024-04-25T14:00:00.000Z'
  },
  {
    id: 'pic-6',
    filename: 'nea_paralia_jog.jpg',
    url: 'https://pinstory.example.com/uploads/nea_paralia_jog.jpg',
    experienceId: 'exp-7',
    uploadedBy: 'user-6',
    createdAt: '2024-05-05T07:30:00.000Z'
  }
];

// ─── REPORTS ─────────────────────────────────────────────
export const reports = [
  {
    id: 'report-1',
    reporterId: 'user-4',
    targetType: 'comment',
    targetId: 'comment-4',
    reason: 'Spam content',
    status: 'pending',
    createdAt: '2024-04-22T10:00:00.000Z'
  }
];

// ─── NOTIFICATIONS ───────────────────────────────────────
export const notifications = [
  {
    id: 'notif-1',
    recipientId: 'user-1',
    senderId: 'user-2',
    message: 'Maria started following you!',
    read: false,
    createdAt: '2024-04-10T10:00:00.000Z'
  },
  {
    id: 'notif-2',
    recipientId: 'user-3',
    senderId: 'user-5',
    message: 'Alex commented on your experience.',
    read: true,
    createdAt: '2024-04-15T17:00:00.000Z'
  },
  {
    id: 'notif-3',
    recipientId: 'user-5',
    senderId: 'user-6',
    message: 'Thodoris added you as a participant!',
    read: false,
    createdAt: '2024-04-20T22:30:00.000Z'
  }
];

// ─── FOLLOWERS ───────────────────────────────────────────
export const followers = [
  {
    id: 'follow-1',
    followerId: 'user-2',
    followedId: 'user-1',
    status: 'accepted',
    createdAt: '2024-01-15T10:00:00.000Z'
  },
  {
    id: 'follow-2',
    followerId: 'user-1',
    followedId: 'user-2',
    status: 'accepted',
    createdAt: '2024-01-15T10:05:00.000Z'
  },
  {
    id: 'follow-3',
    followerId: 'user-5',
    followedId: 'user-3',
    status: 'accepted',
    createdAt: '2024-02-10T12:00:00.000Z'
  },
  {
    id: 'follow-4',
    followerId: 'user-3',
    followedId: 'user-5',
    status: 'accepted',
    createdAt: '2024-02-10T12:05:00.000Z'
  },
  {
    id: 'follow-5',
    followerId: 'user-6',
    followedId: 'user-3',
    status: 'pending',
    createdAt: '2024-03-01T08:00:00.000Z'
  },
  {
    id: 'follow-6',
    followerId: 'user-4',
    followedId: 'user-7',
    status: 'accepted',
    createdAt: '2024-03-05T14:00:00.000Z'
  },
  {
    id: 'follow-7',
    followerId: 'user-8',
    followedId: 'user-6',
    status: 'accepted',
    createdAt: '2024-03-10T09:00:00.000Z'
  },
  {
    id: 'follow-8',
    followerId: 'user-1',
    followedId: 'user-4',
    status: 'pending',
    createdAt: '2024-03-15T16:00:00.000Z'
  }
];
