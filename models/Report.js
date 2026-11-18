/**
 * @file Report.js
 * @description Mongoose Report Schema and Model.
 */
import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({
  reportID: { type: String, required: true, unique: true },
  reason: { type: String, required: true }
}, { timestamps: true });

export const Report = mongoose.models.Report || mongoose.model('Report', reportSchema);
