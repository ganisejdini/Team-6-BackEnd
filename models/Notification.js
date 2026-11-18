/**
 * @file Notification.js
 * @description Mongoose Notification Schema and Model.
 */
import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
  recipientID: { type: String, required: true },
  senderID: { type: String, required: true },
  message: { type: String, required: true }
}, { timestamps: true });

export const Notification = mongoose.models.Notification || mongoose.model('Notification', notificationSchema);
