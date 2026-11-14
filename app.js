import express from 'express';
import cors from 'cors';
import { readFileSync } from 'fs';
import swaggerUi from 'swagger-ui-express';
import { CORS_ORIGIN } from './config/constants.js';
import { logger } from './middleware/logger.js';
import { identifyUser } from './middleware/auth.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import routes from './routes/index.js';

const app = express();

const swaggerDoc = JSON.parse(readFileSync(new URL('./docs/swagger.json', import.meta.url), 'utf-8'));

/* Global middleware */
app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);
app.use(identifyUser);

/* API documentation (Swagger UI) */
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc));

/* All API routes */
app.use('/api', routes);

/* 404 and central error handling */
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
