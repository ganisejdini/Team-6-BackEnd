/**
 * Logs every incoming request (method, url, status, duration).
 * @type {import('express').RequestHandler}
 */
export const logger = (req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start}ms)`);
  });
  next();
};
