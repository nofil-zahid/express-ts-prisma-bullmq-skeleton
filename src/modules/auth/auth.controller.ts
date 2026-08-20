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

export const forgotPassword: RequestHandler = async (req, res) => {
  const { email } = req.body;
  return res.status(httpStatus.OK).json({
    success: true,
    data: { email },
  });
};

export const resetPassword: RequestHandler = async (req, res) => {
  const { email, password } = req.body;
  return res.status(httpStatus.OK).json({
    success: true,
    data: { email, password },
  });
};

export const verifyEmail: RequestHandler = async (req, res) => {
  const { token } = req.query;
  return res.status(httpStatus.OK).json({
    success: true,
    data: { token },
  });
};
