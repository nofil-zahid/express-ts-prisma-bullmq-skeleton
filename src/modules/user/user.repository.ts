import type { Prisma, User } from '../../database/generated/prisma/client.ts';
import { prisma } from '../../database/prisma.ts';

export const findUserById = async (id: string): Promise<User | null> => {
  return prisma.user.findUnique({ where: { id } });
};

export const findUserByEmail = async (email: string): Promise<User | null> => {
  return prisma.user.findUnique({ where: { email } });
};

export const findUserByUsername = async (username: string): Promise<User | null> => {
  return prisma.user.findUnique({ where: { username } });
};

export const findUsers = async (params: {
  skip?: number;
  take?: number;
  where?: Prisma.UserWhereInput;
  orderBy?: Prisma.UserOrderByWithRelationInput;
}): Promise<User[]> => {
  const { skip, take, where, orderBy } = params;
  return prisma.user.findMany({
    ...(skip !== undefined && { skip }),
    ...(take !== undefined && { take }),
    ...(where !== undefined && { where }),
    orderBy: orderBy ?? { createdAt: 'desc' },
  });
};

export const countUsers = async (where?: Prisma.UserWhereInput): Promise<number> => {
  return prisma.user.count({
    ...(where !== undefined && { where }),
  });
};

export const updateUser = async (id: string, data: Prisma.UserUpdateInput): Promise<User> => {
  return prisma.user.update({ where: { id }, data });
};

export const deleteUser = async (id: string): Promise<User> => {
  return prisma.user.delete({ where: { id } });
};
