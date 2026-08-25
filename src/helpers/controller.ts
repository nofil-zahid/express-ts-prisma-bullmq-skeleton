import type { RequestHandler } from 'express';
import httpStatus from 'http-status';
import { ApiError } from '../utils/api-error.ts';
import { addIfNotEmpty } from '../utils/object.ts';

export const homeController: RequestHandler = (_req, res) => {
  const now = new Date().toISOString();
  return res.status(httpStatus.OK).json({ success: true, message: 'Server is working.', timestamp: now });
};

export const mockController: RequestHandler = async (req, res) => {
  return res.status(httpStatus.OK).json({
    success: true,
    message: 'API IS WORKING!!',
    body: addIfNotEmpty(req.body),
    params: addIfNotEmpty(req.params),
    query: addIfNotEmpty(req.query),
  });
};

export const noApiController: RequestHandler = (_req, _res, next) => {
  next(new ApiError('API doesnt exist', httpStatus.NOT_FOUND));
};
