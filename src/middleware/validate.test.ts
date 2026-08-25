import { describe, expect, it, jest } from '@jest/globals';
import type { NextFunction, Request, Response } from 'express';
import httpStatus from 'http-status';
import { z } from 'zod';
import { ApiError } from '../utils/api-error.ts';
import validate from './validate.ts';

const schema = z.object({
  body: z.object({
    email: z.email('Invalid email address'),
  }),
});

const createMockResponse = () => {
  const res = {
    status: jest.fn(),
    json: jest.fn(),
  };
  res.status.mockReturnValue(res);
  res.json.mockReturnValue(res);
  return res as unknown as Response & { status: jest.Mock; json: jest.Mock };
};

describe('validate', () => {
  it('calls next and assigns parsed body on success', () => {
    const next = jest.fn() as NextFunction;
    const req = {
      body: { email: 'ada@example.com' },
      params: {},
      query: {},
    } as unknown as Request;

    validate(schema)(req, createMockResponse(), next);

    expect(next).toHaveBeenCalledWith();
    expect(req.body).toEqual({ email: 'ada@example.com' });
  });

  it('forwards a 400 ApiError when validation fails outside development', () => {
    const next = jest.fn() as NextFunction;
    const req = {
      body: { email: 'not-an-email' },
      params: {},
      query: {},
    } as unknown as Request;

    validate(schema)(req, createMockResponse(), next);

    const error = (next as jest.Mock).mock.calls[0]?.[0];
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({
      message: 'Validation failed',
      statusCode: httpStatus.BAD_REQUEST,
    });
  });
});
