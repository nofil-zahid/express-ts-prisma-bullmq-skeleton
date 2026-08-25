import { describe, expect, it, jest } from '@jest/globals';
import type { NextFunction, Request, Response } from 'express';
import httpStatus from 'http-status';
import { ApiError } from '../utils/api-error.ts';
import { homeController, mockController, noApiController } from './controller.ts';

const createMockResponse = () => {
  const res = {
    status: jest.fn(),
    json: jest.fn(),
  };
  res.status.mockReturnValue(res);
  res.json.mockReturnValue(res);
  return res as unknown as Response & { status: jest.Mock; json: jest.Mock };
};

describe('homeController', () => {
  it('returns a health payload', () => {
    const res = createMockResponse();

    homeController({} as Request, res, jest.fn() as NextFunction);

    expect(res.status).toHaveBeenCalledWith(httpStatus.OK);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message: 'Server is working.',
      timestamp: expect.any(String),
    });
  });
});

describe('mockController', () => {
  it('omits empty body, params, and query', async () => {
    const res = createMockResponse();
    const req = { body: {}, params: {}, query: {} } as unknown as Request;

    await mockController(req, res, jest.fn() as NextFunction);

    expect(res.status).toHaveBeenCalledWith(httpStatus.OK);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message: 'API IS WORKING!!',
      body: undefined,
      params: undefined,
      query: undefined,
    });
  });

  it('includes non-empty request parts', async () => {
    const res = createMockResponse();
    const req = {
      body: { name: 'Ada' },
      params: { id: '1' },
      query: { q: 'search' },
    } as unknown as Request;

    await mockController(req, res, jest.fn() as NextFunction);

    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message: 'API IS WORKING!!',
      body: { name: 'Ada' },
      params: { id: '1' },
      query: { q: 'search' },
    });
  });
});

describe('noApiController', () => {
  it('forwards a 404 ApiError', () => {
    const next = jest.fn() as NextFunction;

    noApiController({} as Request, {} as Response, next);

    expect(next).toHaveBeenCalledTimes(1);
    const error = (next as jest.Mock).mock.calls[0]?.[0];
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({
      message: 'API doesnt exist',
      statusCode: httpStatus.NOT_FOUND,
    });
  });
});
