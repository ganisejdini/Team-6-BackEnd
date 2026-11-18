/**
 * @file userService.js
 * @description Business logic for users and social connections.
 */
import { User } from '../models/User.js';
import { Notification } from '../models/Notification.js';
import { mockUsers, mockNotifications } from '../utils/mockData.js';
import mongoose from 'mongoose';

export const userService = {
  async updateUser(userID, data) {
    const isMongoConnected = mongoose.connection.readyState === 1;
    if (isMongoConnected) {
      return await User.findOneAndUpdate({ userID }, data, { new: true, upsert: true });
    } else {
      let user = mockUsers.find(u => u.userID === userID);
      if (!user) {
        user = { userID, followers: [], following: [], pendingRequests: [], profileType: 'public', ...data };
        mockUsers.push(user);
      } else {
        Object.assign(user, data);
      }
      return user;
    }
  },

  async followUser(followedID, followerID) {
    const isMongoConnected = mongoose.connection.readyState === 1;
    let followedUser;

    if (isMongoConnected) {
      followedUser = await User.findOne({ userID: followedID });
      if (!followedUser) throw { statusCode: 404, message: 'User to follow not found' };

      if (followedUser.profileType === 'private') {
        await User.updateOne({ userID: followedID }, { $addToSet: { pendingRequests: followerID } });
        await Notification.create({ recipientID: followedID, senderID: followerID, message: `${followerID} sent you a follow request.` });
        return { status: 'pending', message: 'Follow request sent' };
      } else {
        await User.updateOne({ userID: followedID }, { $addToSet: { followers: followerID } });
        await User.updateOne({ userID: followerID }, { $addToSet: { following: followedID } });
        await Notification.create({ recipientID: followedID, senderID: followerID, message: `${followerID} started following you.` });
        return { status: 'following', message: 'Follow relationship created' };
      }
    } else {
      followedUser = mockUsers.find(u => u.userID === followedID);
      const followerUser = mockUsers.find(u => u.userID === followerID);
      if (!followedUser) throw { statusCode: 404, message: 'User not found' };

      if (followedUser.profileType === 'private') {
        if (!followedUser.pendingRequests.includes(followerID)) followedUser.pendingRequests.push(followerID);
        mockNotifications.push({ recipientID: followedID, senderID: followerID, message: `${followerID} sent you a follow request.` });
        return { status: 'pending', message: 'Follow request sent' };
      } else {
        if (!followedUser.followers.includes(followerID)) followedUser.followers.push(followerID);
        if (followerUser && !followerUser.following.includes(followedID)) followerUser.following.push(followedID);
        mockNotifications.push({ recipientID: followedID, senderID: followerID, message: `${followerID} started following you.` });
        return { status: 'following', message: 'Follow relationship created' };
      }
    }
  },

  async unfollowUser(followedID, followerID) {
    const isMongoConnected = mongoose.connection.readyState === 1;
    if (isMongoConnected) {
      await User.updateOne({ userID: followedID }, { $pull: { followers: followerID } });
      await User.updateOne({ userID: followerID }, { $pull: { following: followedID } });
      await Notification.create({ recipientID: followedID, senderID: followerID, message: `${followerID} stopped following you.` });
    } else {
      const followed = mockUsers.find(u => u.userID === followedID);
      const follower = mockUsers.find(u => u.userID === followerID);
      if (followed) followed.followers = followed.followers.filter(id => id !== followerID);
      if (follower) follower.following = follower.following.filter(id => id !== followedID);
      mockNotifications.push({ recipientID: followedID, senderID: followerID, message: `${followerID} stopped following you.` });
    }
  },

  async handleFollowRequest(userID, followerID, profileType) {
    const isMongoConnected = mongoose.connection.readyState === 1;
    if (isMongoConnected) {
      await User.updateOne({ userID }, { $pull: { pendingRequests: followerID }, $addToSet: { followers: followerID } });
      if (profileType) {
        await User.updateOne({ userID }, { profileType });
      }
    } else {
      const user = mockUsers.find(u => u.userID === userID);
      if (user) {
        user.pendingRequests = user.pendingRequests.filter(id => id !== followerID);
        if (!user.followers.includes(followerID)) user.followers.push(followerID);
        if (profileType) user.profileType = profileType;
      }
    }
  },

  async sendNotification(recipientID, senderID, message) {
    const isMongoConnected = mongoose.connection.readyState === 1;
    const notif = { recipientID, senderID, message };
    if (isMongoConnected) {
      return await Notification.create(notif);
    } else {
      mockNotifications.push(notif);
      return notif;
    }
  }
};