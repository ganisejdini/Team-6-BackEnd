/**
 * @file User.js
 * @description Mongoose User Schema and Model.
 */
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  userID: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  surname: { type: String, required: true },
  email: { type: String, required: true },
  profileType: { type: String, enum: ['public', 'private'], default: 'public' },
  followers: [{ type: String }],
  following: [{ type: String }],
  pendingRequests: [{ type: String }]
}, { timestamps: true });

export const User = mongoose.models.User || mongoose.model('User', userSchema);