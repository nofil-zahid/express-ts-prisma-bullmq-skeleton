import type { RequestHandler } from 'express';
import httpStatus from 'http-status';

export const homeController: RequestHandler = (_req, res) => {
  const now = new Date().toISOString();
  return res.status(httpStatus.OK).json({ success: true, message: 'Server is working.', timestamp: now });
};

export const mockController: RequestHandler = async (req, res) => {
  return res.status(httpStatus.OK).json({
    success: true,
    message: 'API IS WORKING!!',
    ...(Object.keys(req.body || {}).length && { body: req.body }),
    ...(Object.keys(req.params || {}).length && { params: req.params }),
    ...(Object.keys(req.query || {}).length && { query: req.query }),
  });
};
