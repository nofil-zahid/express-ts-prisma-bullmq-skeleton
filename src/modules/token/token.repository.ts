import type { Prisma, Token, TokenType } from '../../database/generated/prisma/client.ts';
import { prisma } from '../../database/prisma.ts';

export const createToken = async (data: Prisma.TokenUncheckedCreateInput): Promise<Token> => {
  return prisma.token.create({ data });
};

export const findTokenByIdAndUserId = async (id: string, userId: string): Promise<Token | null> => {
  return prisma.token.findFirst({ where: { id, userId } });
};

export const findTokenById = async (id: string): Promise<Token | null> => {
  return prisma.token.findUnique({ where: { id } });
};

export const findTokenByToken = async (token: string): Promise<Token | null> => {
  return prisma.token.findUnique({ where: { token } });
};

export const findToken = async (where: Prisma.TokenWhereInput): Promise<Token | null> => {
  return prisma.token.findFirst({ where });
};

export const updateToken = async (id: string, data: Prisma.TokenUpdateInput): Promise<Token> => {
  return prisma.token.update({ where: { id }, data });
};

export const deleteToken = async (id: string): Promise<Token> => {
  return prisma.token.delete({ where: { id } });
};

export const deleteTokensByUserId = async (userId: string, type?: TokenType): Promise<Prisma.BatchPayload> => {
  return prisma.token.deleteMany({ where: { userId, ...(type && { type }) } });
};
