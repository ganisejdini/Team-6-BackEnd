/**
 * @file database.js
 * @description MongoDB connection manager with mock data fallback.
 */

import mongoose from 'mongoose';

/**
 * Connects to MongoDB if MONGODB_URI is provided, otherwise runs in mock memory mode.
 * @returns {Promise<boolean>} Connection status
 */
export const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    console.warn('⚠️ MONGODB_URI not provided. Operating in in-memory Mock Data mode.');
    return false;
  }

  try {
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB Atlas successfully.');
    return true;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    console.warn('⚠️ Falling back to in-memory Mock Data mode.');
    return false;
  }
};
