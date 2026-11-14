import * as db from '../data/mockData.js';

/**
 * "Database" layer.
 * The project uses hardcoded mock data kept in memory (no MongoDB),
 * so every server start begins with the same demo data.
 * @returns {typeof db} the in-memory collections
 */
export const getDb = () => db;
