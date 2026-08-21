import type { RequestHandler } from 'express';
import httpStatus from 'http-status';
import { TokenType } from '../database/generated/prisma/client.ts';
import * as authRepository from '../modules/auth/auth.repository.ts';
import * as tokenService from '../modules/token/token.service.ts';
import { ApiError } from '../utils/api-error.ts';

type AuthenticateOptions = {
  optional?: boolean;
};

export const authenticate = (options: AuthenticateOptions = {}): RequestHandler => {
  return async (req, _res, next) => {
    const { optional = false } = options;
    const authorization = req.headers.authorization;

    if (!authorization?.startsWith('Bearer ')) {
      if (optional) {
        return next();
      }
      return next(new ApiError('Authentication required', httpStatus.UNAUTHORIZED));
    }

    const token = authorization.slice(7);

    if (!token) {
      if (optional) {
        return next();
      }
      return next(new ApiError('Authentication token is required', httpStatus.UNAUTHORIZED));
    }

    try {
      const payload = tokenService.verifyToken(token, TokenType.ACCESS);

      const user = await authRepository.findUserById(payload.sub);

      if (!user || user.passwordVersion !== payload.metadata?.passwordVersion) {
        if (optional) {
          return next();
        }
        return next(new ApiError('User not found or token invalidated', httpStatus.UNAUTHORIZED));
      }

      req.user = user;

      return next();
    } catch (error) {
      if (optional) {
        return next();
      }

      return next(error);
    }
  };
};
