/**
 * @file experienceService.js
 * @description Business logic for experiences.
 */
import { Experience } from '../models/Experience.js';
import { User } from '../models/User.js';
import { mockExperiences, mockUsers } from '../utils/mockData.js';
import mongoose from 'mongoose';

export const experienceService = {
  async getAllExperiences(query) {
    const isMongoConnected = mongoose.connection.readyState === 1;
    let results = [];

    if (isMongoConnected) {
      let filter = {};
      if (query.keyword) {
        filter.$or = [
          { title: new RegExp(query.keyword, 'i') },
          { location: new RegExp(query.keyword, 'i') }
        ];
      }
      if (query.experienceID) {
        filter.expID = query.experienceID;
      }
      let dbQuery = Experience.find(filter);
      if (query.sortByRating === 'true' || query.sortByRating === true) {
        dbQuery = dbQuery.sort({ rating: -1 });
      }
      results = await dbQuery.lean();
    } else {
      results = [...mockExperiences];
      if (query.keyword) {
        const kw = query.keyword.toLowerCase();
        results = results.filter(e => e.title.toLowerCase().includes(kw) || e.location.toLowerCase().includes(kw));
      }
      if (query.experienceID) {
        results = results.filter(e => e.expID === query.experienceID);
      }
      if (query.sortByRating === 'true' || query.sortByRating === true) {
        results.sort((a, b) => b.rating - a.rating);
      }
    }
    return results;
  },

  async createExperience(data) {
    const isMongoConnected = mongoose.connection.readyState === 1;
    const newExp = {
      expID: `exp-${Date.now()}`,
      title: data.title || 'Untitled Experience',
      location: data.location,
      date: data.date,
      visibility: data.visibility || 'public',
      category: data.category || 'sights',
      rating: data.rating || 0,
      description: data.description || '',
      pictureID: '',
      pictureFile: '',
      addedUsers: []
    };

    if (isMongoConnected) {
      return await Experience.create(newExp);
    } else {
      mockExperiences.push(newExp);
      return newExp;
    }
  },

  async updateExperience(expID, data) {
    const isMongoConnected = mongoose.connection.readyState === 1;
    if (isMongoConnected) {
      return await Experience.findOneAndUpdate({ expID }, data, { new: true });
    } else {
      const exp = mockExperiences.find(e => e.expID === expID);
      if (!exp) return null;
      Object.assign(exp, data);
      return exp;
    }
  },

  async deleteExperience(expID) {
    const isMongoConnected = mongoose.connection.readyState === 1;
    if (isMongoConnected) {
      return await Experience.findOneAndDelete({ expID });
    } else {
      const idx = mockExperiences.findIndex(e => e.expID === expID);
      if (idx === -1) return null;
      return mockExperiences.splice(idx, 1)[0];
    }
  },

  async addPicture(expID, pictureID, pictureFile) {
    return await this.updateExperience(expID, { pictureID, pictureFile });
  },

  async addMutualUser(expID, userID, currentUserID = 'user-1') {
    // Check mutual follower rule (R-13): current user must follow userID and userID must follow current user
    const isMongoConnected = mongoose.connection.readyState === 1;
    let currentUser, targetUser;

    if (isMongoConnected) {
      currentUser = await User.findOne({ userID: currentUserID });
      targetUser = await User.findOne({ userID });
    } else {
      currentUser = mockUsers.find(u => u.userID === currentUserID);
      targetUser = mockUsers.find(u => u.userID === userID);
    }

    if (!targetUser || !currentUser) {
      throw { statusCode: 404, message: 'User not found' };
    }

    const isMutual = currentUser.following.includes(userID) && targetUser.following.includes(currentUserID);
    if (!isMutual) {
      throw { statusCode: 400, message: 'You can only add users who follow you back' };
    }

    if (isMongoConnected) {
      return await Experience.findOneAndUpdate({ expID }, { $addToSet: { addedUsers: userID } }, { new: true });
    } else {
      const exp = mockExperiences.find(e => e.expID === expID);
      if (!exp) return null;
      if (!exp.addedUsers.includes(userID)) exp.addedUsers.push(userID);
      return exp;
    }
  }
};