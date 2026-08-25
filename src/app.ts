import express from 'express';
import httpStatus from 'http-status';
import { errorConverter, errorHandler } from './middleware/error';
import router from './modules';
import { ApiError } from './utils/api-error';

const app = express();

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.get('/', (_req, res) => {
  res.json({ success: true, message: 'SERVER IS WORKING...' });
});

app.use('/api/v1', router);

app.use((_req, _res, next) => {
  next(new ApiError('Api doesnt exist', httpStatus.NOT_FOUND));
});

app.use(errorConverter);
app.use(errorHandler);

export default app;
