import type { RequestHandler } from 'express';
import httpStatus from 'http-status';
import * as jobsService from './jobs.service.ts';

export const getStatus: RequestHandler = async (_req, res) => {
  const data = await jobsService.getJobsStatus();
  return res.status(httpStatus.OK).json({
    success: true,
    data,
  });
};
