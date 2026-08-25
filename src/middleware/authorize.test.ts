import { describe, expect, it, jest } from '@jest/globals';
import type { NextFunction, Request, Response } from 'express';
import httpStatus from 'http-status';
import type { User } from '../database/generated/prisma/client.ts';
import { Role } from '../database/generated/prisma/enums.ts';
import { ApiError } from '../utils/api-error.ts';
import { authorize } from './authorize.ts';

describe('authorize', () => {
  it('rejects unauthenticated requests', () => {
    const next = jest.fn() as NextFunction;
    const middleware = authorize(Role.ADMIN);

    middleware({} as Request, {} as Response, next);

    const error = (next as jest.Mock).mock.calls[0]?.[0];
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({
      message: 'Authentication required',
      statusCode: httpStatus.UNAUTHORIZED,
    });
  });

  it('rejects users without an allowed role', () => {
    const next = jest.fn() as NextFunction;
    const req = { user: { role: Role.USER } as User } as Request;

    authorize(Role.ADMIN)(req, {} as Response, next);

    const error = (next as jest.Mock).mock.calls[0]?.[0];
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({
      message: 'You do not have permission to access this resource',
      statusCode: httpStatus.FORBIDDEN,
    });
  });

  it('allows users with a matching role', () => {
    const next = jest.fn() as NextFunction;
    const req = { user: { role: Role.ADMIN } as User } as Request;

    authorize(Role.ADMIN)(req, {} as Response, next);

    expect(next).toHaveBeenCalledWith();
  });

  it('allows any authenticated user when no roles are specified', () => {
    const next = jest.fn() as NextFunction;
    const req = { user: { role: Role.USER } as User } as Request;

    authorize()(req, {} as Response, next);

    expect(next).toHaveBeenCalledWith();
  });
});
