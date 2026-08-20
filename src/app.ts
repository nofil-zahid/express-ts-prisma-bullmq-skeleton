import express from 'express';
import helmet from 'helmet';
import httpStatus from 'http-status';
import { corsMiddleware } from './middleware/cors.ts';
import { errorConverter, errorHandler } from './middleware/error.ts';
import { apiLogger } from './middleware/logger.ts';
import { apiRateLimit } from './middleware/rate-limit.ts';
import router from './modules/index.ts';
import { ApiError } from './utils/api-error.ts';

const app = express();

app.use(corsMiddleware);

app.use(helmet());

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.use(apiLogger);

app.get('/', (_req, res) => {
  res.json({ success: true, message: 'SERVER IS WORKING...' });
});

app.use('/api/v1', apiRateLimit, router);

app.use((req, _res, next) => {
  console.log('Api doesnt exist', req.url);
  next(new ApiError('Api doesnt exist', httpStatus.NOT_FOUND));
});

app.use(errorConverter);
app.use(errorHandler);

export default app;
