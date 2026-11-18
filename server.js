/**
 * @file server.js
 * @description Application server entry point.
 */
import dotenv from 'dotenv';
import app from './app.js';
import { connectDB } from './config/database.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 PinStory server listening on port ${PORT}`);
  });
};

startServer();