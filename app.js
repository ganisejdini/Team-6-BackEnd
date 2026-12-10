import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'node:url';
import { routes } from './routes/index.js';

export const app = express();
app.disable('x-powered-by');
const frontendOrigins = (process.env.FRONTEND_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
app.use(cors({ origin: frontendOrigins }));
app.use(express.json({ limit: '3mb' }));
app.use(
  '/media',
  express.static(fileURLToPath(new URL('./media', import.meta.url))),
);
app.get('/docs/swagger.json', (req, res) =>
  res.sendFile(fileURLToPath(new URL('./docs/swagger.json', import.meta.url))),
);
app.use('/api', routes);
app.use((req, res, next) =>
  next(Object.assign(new Error('Route not found'), { status: 404 })),
);
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status || (err.name === 'MulterError' ? 400 : 500);
  res
    .status(status)
    .json({
      success: false,
      data: null,
      error: status,
      message: status === 500 ? 'Internal server error' : err.message,
    });
});
