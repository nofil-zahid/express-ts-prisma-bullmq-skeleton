import { describe, expect, it, jest } from '@jest/globals';
import type { NextFunction, Request, Response } from 'express';
import httpStatus from 'http-status';
import { ApiError } from '../utils/api-error.ts';
import { errorConverter, errorHandler } from './error.ts';

const createMockResponse = () => {
  const res = {
    status: jest.fn(),
    json: jest.fn(),
    locals: {} as { errorMessage?: string },
  };
  res.status.mockReturnValue(res);
  res.json.mockReturnValue(res);
  return res as unknown as Response & {
    status: jest.Mock;
    json: jest.Mock;
    locals: { errorMessage?: string };
  };
};

describe('errorConverter', () => {
  it('passes an ApiError through unchanged', () => {
    const next = jest.fn() as NextFunction;
    const error = new ApiError('Nope', httpStatus.BAD_REQUEST);

    errorConverter(error, {} as Request, {} as Response, next);

    expect(next).toHaveBeenCalledWith(error);
  });

  it('wraps a generic error as a non-operational ApiError', () => {
    const next = jest.fn() as NextFunction;
    const error = new Error('Unexpected failure');

    errorConverter(error as ApiError, {} as Request, {} as Response, next);

    const converted = (next as jest.Mock).mock.calls[0]?.[0];
    expect(converted).toBeInstanceOf(ApiError);
    expect(converted).toMatchObject({
      message: 'Unexpected failure',
      statusCode: httpStatus.INTERNAL_SERVER_ERROR,
      isOperational: false,
    });
  });
});

describe('errorHandler', () => {
  it('returns the error payload and stores the message on locals', () => {
    const res = createMockResponse();
    const error = new ApiError('Not found', httpStatus.NOT_FOUND);

    errorHandler(error, {} as Request, res, jest.fn() as NextFunction);

    expect(res.locals.errorMessage).toBe('Not found');
    expect(res.status).toHaveBeenCalledWith(httpStatus.NOT_FOUND);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      error: { message: 'Not found' },
    });
  });
});
