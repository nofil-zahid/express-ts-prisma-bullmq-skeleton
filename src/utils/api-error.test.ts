import { describe, expect, it } from '@jest/globals';
import { ApiError } from './api-error.ts';

describe('ApiError', () => {
  it('uses a 500 status and is operational by default', () => {
    const error = new ApiError('Something went wrong');

    expect(error).toBeInstanceOf(Error);
    expect(error.message).toBe('Something went wrong');
    expect(error.statusCode).toBe(500);
    expect(error.isOperational).toBe(true);
    expect(error.stack).toBeDefined();
  });

  it('accepts a custom status code and operational flag', () => {
    const error = new ApiError('Not found', 404, false);

    expect(error.statusCode).toBe(404);
    expect(error.isOperational).toBe(false);
  });

  it('uses a provided stack trace', () => {
    const error = new ApiError('Boom', 500, true, 'custom-stack');

    expect(error.stack).toBe('custom-stack');
  });
});
