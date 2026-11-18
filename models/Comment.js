/**
 * @file Comment.js
 * @description Mongoose Comment Schema and Model.
 */
import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
  commentID: { type: String, required: true, unique: true },
  expID: { type: String, required: true },
  userID: { type: String, required: true },
  text: { type: String, required: true }
}, { timestamps: true });

export const Comment = mongoose.models.Comment || mongoose.model('Comment', commentSchema);
