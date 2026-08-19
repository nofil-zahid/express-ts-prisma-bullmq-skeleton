import type { RequestHandler } from 'express';
import httpStatus from 'http-status';

export const signIn: RequestHandler = async (req, res) => {
  const { email, password } = req.body;
  return res.status(httpStatus.OK).json({
    success: true,
    data: { email, password },
  });
};

export const signUp: RequestHandler = async (req, res) => {
  const { email, password, username } = req.body;
  return res.status(httpStatus.CREATED).json({
    success: true,
    data: { email, password, username },
  });
};
