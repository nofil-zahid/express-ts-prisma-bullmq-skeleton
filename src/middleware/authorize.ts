import type { RequestHandler } from 'express';
import httpStatus from 'http-status';
import type { Role } from '../database/generated/prisma/enums.ts';
import { ApiError } from '../utils/api-error.ts';

export const authorize = (...allowedRoles: Role[]): RequestHandler => {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new ApiError('Authentication required', httpStatus.UNAUTHORIZED));
    }

    if (allowedRoles.length > 0 && !allowedRoles.includes(req.user.role)) {
      return next(new ApiError('You do not have permission to access this resource', httpStatus.FORBIDDEN));
    }

    next();
  };
};
