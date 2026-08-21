import type { RequestHandler } from 'express';
import httpStatus from 'http-status';
import * as userService from './user.service.ts';
import type { GetUsersQueryType, UpdateUserType } from './user.type.ts';

export const getMe: RequestHandler = async (req, res) => {
  const userId = req.user?.id as string;
  const user = await userService.getMe(userId);
  return res.status(httpStatus.OK).json({
    success: true,
    data: user,
  });
};

export const getUsers: RequestHandler = async (req, res) => {
  const result = await userService.getUsers(req.query as unknown as GetUsersQueryType);
  return res.status(httpStatus.OK).json({
    success: true,
    data: result,
  });
};

export const updateUser: RequestHandler = async (req, res) => {
  const userId = req.user?.id as string;
  const user = await userService.updateUser(userId, req.body as UpdateUserType);
  return res.status(httpStatus.OK).json({
    success: true,
    data: user,
    message: 'Profile updated successfully',
  });
};
