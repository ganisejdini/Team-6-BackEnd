/**
 * @file reportService.js
 * @description Business logic for content reports.
 */
import { Report } from '../models/Report.js';
import { mockReports } from '../utils/mockData.js';
import mongoose from 'mongoose';

export const reportService = {
  async submitReport(reportID, reason) {
    const isMongoConnected = mongoose.connection.readyState === 1;
    const newReport = {
      reportID: reportID || `rep-${Date.now()}`,
      reason
    };

    if (isMongoConnected) {
      return await Report.create(newReport);
    } else {
      mockReports.push(newReport);
      return newReport;
    }
  }
};