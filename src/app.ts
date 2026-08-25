import express from 'express';
import helmet from 'helmet';
import { homeController, noApiController } from './helpers/controller.ts';
import { corsMiddleware } from './middleware/cors.ts';
import { errorConverter, errorHandler } from './middleware/error.ts';
import { apiLogger } from './middleware/logger.ts';
import { apiRateLimit } from './middleware/rate-limit.ts';
import router from './modules/index.ts';

const app = express();

app.use(corsMiddleware);

app.use(helmet());

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.use(apiLogger);

app.get('/', homeController);

app.use('/api/v1', apiRateLimit, router);

app.use(noApiController);

app.use(errorConverter);
app.use(errorHandler);

export default app;
