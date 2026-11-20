import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import routes from './routes/index.js';
import { errorHandler } from './middleware/errorHandler.js';
import { loggerMiddleware } from './middleware/logger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use(loggerMiddleware);

// Swagger Documentation endpoint
app.get('/api/docs', (req, res) => {
  const swaggerPath = path.join(__dirname, 'docs', 'swagger.json');
  if (fs.existsSync(swaggerPath)) {
    const swaggerDoc = JSON.parse(fs.readFileSync(swaggerPath, 'utf8'));
    return res.json(swaggerDoc);
  }
  return res.status(404).json({
    success: false,
    data: null,
    error: 'Swagger documentation not found',
    message: 'docs/swagger.json does not exist'
  });
});

// API Routes
app.use('/api', routes);

// Health check
app.get('/', (req, res) => {
  res.json({
    success: true,
    data: { name: 'PinStory API', version: '1.0.0' },
    error: null,
    message: 'Welcome to PinStory — Map your moments!'
  });
});

// Error handling
app.use(errorHandler);

export default app;
