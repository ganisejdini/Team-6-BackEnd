/**
 * @file Experience.js
 * @description Mongoose Experience Schema and Model.
 */
import mongoose from 'mongoose';
import { EXPERIENCE_CATEGORIES } from '../config/constants.js';

const experienceSchema = new mongoose.Schema({
  expID: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  location: { type: String, required: true },
  date: { type: String, required: true },
  visibility: { type: String, enum: ['public', 'private'], default: 'public' },
  category: { type: String, enum: EXPERIENCE_CATEGORIES, default: 'sights' },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  description: { type: String, default: '' },
  pictureID: { type: String, default: '' },
  pictureFile: { type: String, default: '' },
  addedUsers: [{ type: String }]
}, { timestamps: true });

export const Experience = mongoose.models.Experience || mongoose.model('Experience', experienceSchema);
