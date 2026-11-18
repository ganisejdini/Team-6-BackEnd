/**
 * @file commentService.js
 * @description Business logic for comments.
 */
import { Comment } from '../models/Comment.js';
import { mockComments } from '../utils/mockData.js';
import mongoose from 'mongoose';

export const commentService = {
  async addComment(expID, userID, text, commentID) {
    const isMongoConnected = mongoose.connection.readyState === 1;
    const newComment = {
      commentID: commentID || `comm-${Date.now()}`,
      expID,
      userID: userID || 'user-1',
      text
    };

    if (isMongoConnected) {
      return await Comment.create(newComment);
    } else {
      mockComments.push(newComment);
      return newComment;
    }
  },

  async updateComment(commentID, text) {
    const isMongoConnected = mongoose.connection.readyState === 1;
    if (isMongoConnected) {
      return await Comment.findOneAndUpdate({ commentID }, { text }, { new: true });
    } else {
      const comm = mockComments.find(c => c.commentID === commentID);
      if (!comm) return null;
      comm.text = text;
      return comm;
    }
  },

  async deleteComment(commentID) {
    const isMongoConnected = mongoose.connection.readyState === 1;
    if (isMongoConnected) {
      return await Comment.findOneAndDelete({ commentID });
    } else {
      const idx = mockComments.findIndex(c => c.commentID === commentID);
      if (idx === -1) return null;
      return mockComments.splice(idx, 1)[0];
    }
  }
};