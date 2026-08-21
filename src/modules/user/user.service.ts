import httpStatus from 'http-status';
import type { Prisma, User } from '../../database/generated/prisma/client.ts';
import { ApiError } from '../../utils/api-error.ts';
import { removeUndefined } from '../../utils/object.ts';
import * as userRepository from './user.repository.ts';
import type { GetUsersQueryType, UpdateUserType } from './user.type.ts';

const sanitizeUser = (user: User): Omit<User, 'password'> => {
  const { password, ...safeUser } = user;
  return safeUser;
};

export const getMe = async (userId: string) => {
  const user = await userRepository.findUserById(userId);

  if (!user) {
    throw new ApiError('User not found', httpStatus.NOT_FOUND);
  }

  return sanitizeUser(user);
};

export const getUsers = async (query?: GetUsersQueryType) => {
  const page = query?.page ?? 1;
  const limit = query?.limit ?? 10;
  const skip = (page - 1) * limit;

  const where: Prisma.UserWhereInput = {
    deletedAt: null,
    ...(query?.search && {
      OR: [
        { fullName: { contains: query.search, mode: 'insensitive' } },
        { username: { contains: query.search, mode: 'insensitive' } },
        { email: { contains: query.search, mode: 'insensitive' } },
      ],
    }),
  };

  const [users, total] = await Promise.all([
    userRepository.findUsers({ skip, take: limit, where }),
    userRepository.countUsers(where),
  ]);

  return {
    users: users.map(sanitizeUser),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const updateUser = async (userId: string, data: UpdateUserType) => {
  const user = await userRepository.findUserById(userId);

  if (!user) {
    throw new ApiError('User not found', httpStatus.NOT_FOUND);
  }

  if (data.username && data.username !== user.username) {
    const existingUser = await userRepository.findUserByUsername(data.username);

    if (existingUser && existingUser.id !== userId) {
      throw new ApiError('Username is already taken', httpStatus.CONFLICT);
    }
  }

  const updateData: Prisma.UserUpdateInput = removeUndefined({
    fullName: data.fullName,
    username: data.username,
  });

  const updatedUser = await userRepository.updateUser(userId, updateData);

  return sanitizeUser(updatedUser);
};
