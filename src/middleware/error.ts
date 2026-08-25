import type { NextFunction, Request, Response } from 'express';
import httpStatus from 'http-status';
import { env } from '../config/env.ts';
import type { TypeHttpStatus } from '../types/httpstatus.ts';
import { ApiError } from '../utils/api-error.ts';

export const errorConverter = (err: ApiError, _req: Request, _res: Response, next: NextFunction) => {
  let error = err;

  if (!(error instanceof ApiError)) {
    const statusCode = (error as ApiError).statusCode || httpStatus.INTERNAL_SERVER_ERROR;
    const message = (error as ApiError).message || (httpStatus as TypeHttpStatus)[statusCode] || 'Internal Server Error';
    error = new ApiError(message, statusCode, false, err.stack);
  }

  next(error);
};

export const errorHandler = (err: ApiError, _req: Request, res: Response, _next: NextFunction) => {
  let { statusCode, message } = err;

  const envMode = env.NODE_ENV || 'development';

  if (envMode === 'production' && !err.isOperational) {
    statusCode = httpStatus.INTERNAL_SERVER_ERROR;
    message = (httpStatus as TypeHttpStatus)[httpStatus.INTERNAL_SERVER_ERROR] || 'Internal Server Error';
  }

  res.locals.errorMessage = err.message;

  const response = {
    success: false,
    error: {
      message,
      code: statusCode,
    },
    ...(envMode === 'development' && { stack: err.stack }),
  };

  console.error('XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX');
  console.error('Error:', err.message);
  console.error('XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX');

  return res.status(statusCode || 500).json(response);
};
