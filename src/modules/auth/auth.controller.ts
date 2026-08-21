import type { RequestHandler } from 'express';
import httpStatus from 'http-status';
import * as authService from './auth.service.ts';
import type { SignInType, SignUpType } from './auth.type.ts';

export const signIn: RequestHandler = async (req, res) => {
  const { user, tokens } = await authService.signIn(req.body as SignInType);
  const { password, ...safeUser } = user;
  return res.status(httpStatus.OK).json({
    success: true,
    data: {
      user: safeUser,
      tokens,
    },
  });
};

export const signUp: RequestHandler = async (req, res) => {
  const user = await authService.signUp(req.body as SignUpType);
  const { password, ...safeUser } = user;
  return res.status(httpStatus.CREATED).json({
    success: true,
    data: safeUser,
    message: `Open your ${safeUser.email.split('@')[1]} to verify your email`,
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
  const { token } = req.query as { token: string };
  await authService.verifyEmail(token);
  return res.status(httpStatus.OK).json({
    success: true,
    message: 'Email verified successfully',
  });
};
