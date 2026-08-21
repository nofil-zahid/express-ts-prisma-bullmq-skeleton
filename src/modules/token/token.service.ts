import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { envVars } from '../../config/env.ts';
import {
  ACCESS_TOKEN_EXPIRATION_MS,
  REFRESH_TOKEN_EXPIRATION_MS,
  RESET_PASSWORD_EXPIRATION_MS,
  VERIFY_EMAIL_EXPIRATION_MS,
} from '../../constants/token.ts';
import { type Token, TokenType, type User } from '../../database/generated/prisma/client.ts';
import * as tokenRepository from './token.repository.ts';
import type { AuthTokens, TokenPayload } from './token.type.ts';

export const hashToken = (token: string): string => {
  return crypto.createHash('sha256').update(token).digest('hex');
};

export const generateToken = (
  userId: string,
  expires: Date,
  type: TokenType,
  secret: string = envVars.TOKEN_SECRET,
  tokenId?: string,
  extraPayload?: Partial<Omit<TokenPayload, 'sub' | 'type' | 'iat' | 'exp'>>,
): string => {
  const payload: TokenPayload = {
    sub: userId,
    type,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(expires.getTime() / 1000),
    ...(tokenId && { jti: tokenId }),
    ...(extraPayload || {}),
  };

  return jwt.sign(payload, secret);
};

export const saveToken = async (
  token: string,
  userId: string,
  expires: Date,
  type: TokenType,
  tokenId?: string,
  isBlacklisted = false,
): Promise<Token> => {
  const hashedToken = hashToken(token);

  return tokenRepository.createToken({
    ...(tokenId && { id: tokenId }),
    token: hashedToken,
    userId,
    expires,
    type,
    isBlacklisted,
  });
};

export const generateAuthTokens = async (user: Pick<User, 'id'>): Promise<AuthTokens> => {
  const accessTokenExpires = new Date(Date.now() + ACCESS_TOKEN_EXPIRATION_MS);
  const accessToken = generateToken(user.id, accessTokenExpires, TokenType.ACCESS, undefined, undefined, {
    metadata: { passwordVersion: (user as User).passwordVersion },
  });

  const refreshTokenExpires = new Date(Date.now() + REFRESH_TOKEN_EXPIRATION_MS);
  const refreshTokenId = crypto.randomUUID();
  const refreshToken = generateToken(user.id, refreshTokenExpires, TokenType.REFRESH, envVars.TOKEN_SECRET, refreshTokenId);

  await saveToken(refreshToken, user.id, refreshTokenExpires, TokenType.REFRESH, refreshTokenId);

  return {
    access: {
      token: accessToken,
      expires: accessTokenExpires,
    },
    refresh: {
      token: refreshToken,
      expires: refreshTokenExpires,
    },
  };
};

export const generateVerifyEmailToken = async (user: Pick<User, 'id'>): Promise<{ token: string; expires: Date }> => {
  const expires = new Date(Date.now() + VERIFY_EMAIL_EXPIRATION_MS);
  const tokenId = crypto.randomUUID();
  const token = generateToken(user.id, expires, TokenType.VERIFY_EMAIL, envVars.TOKEN_SECRET, tokenId);
  await saveToken(token, user.id, expires, TokenType.VERIFY_EMAIL, tokenId);
  return { token, expires };
};

export const generateResetPasswordToken = async (user: Pick<User, 'id'>): Promise<{ token: string; expires: Date }> => {
  const expires = new Date(Date.now() + RESET_PASSWORD_EXPIRATION_MS);
  const tokenId = crypto.randomUUID();
  const token = generateToken(user.id, expires, TokenType.RESET_PASSWORD, envVars.TOKEN_SECRET, tokenId);
  await saveToken(token, user.id, expires, TokenType.RESET_PASSWORD, tokenId);
  return { token, expires };
};

export const verifyToken = <T extends TokenPayload>(
  token: string,
  type?: TokenType,
  secret: string = envVars.TOKEN_SECRET,
): T => {
  const payload = jwt.verify(token, secret) as T;

  if (type && payload.type !== type) {
    throw new Error(`Token type mismatch. Expected ${type}, got ${payload.type}`);
  }

  return payload;
};

export const findTokenByIdAndUserId = async (tokenId: string, userId: string): Promise<Token | null> => {
  return tokenRepository.findTokenByIdAndUserId(tokenId, userId);
};

export const deleteTokensByUserId = async (userId: string, type?: TokenType) => {
  return tokenRepository.deleteTokensByUserId(userId, type);
};
