import type { RequestHandler } from 'express';
import httpStatus from 'http-status';
import type { ZodType, z } from 'zod';
import { envVars } from '../config/env.ts';
import { ApiError } from '../utils/api-error.ts';

type ValidationErrors = {
  body: Record<string, string>;
  params: Record<string, string>;
  query: Record<string, string>;
};

const formatValidationErrors = (error: z.ZodError): ValidationErrors => {
  const errors: ValidationErrors = {
    body: {},
    params: {},
    query: {},
  };

  for (const issue of error.issues) {
    const [location, field] = issue.path;

    if (location !== 'body' && location !== 'params' && location !== 'query') {
      continue;
    }

    if (typeof field === 'string') {
      errors[location][field] = issue.message;
    } else {
      errors[location]._error = issue.message;
    }
  }

  return errors;
};

const validate = (schema: ZodType): RequestHandler => {
  return (req, res, next) => {
    const result = schema.safeParse({
      body: req.body ?? {},
      params: req.params ?? {},
      query: req.query ?? {},
    });

    if (!result.success) {
      const errors = formatValidationErrors(result.error);

      if (envVars.NODE_ENV === 'development') {
        return res.status(httpStatus.BAD_REQUEST).json({
          success: false,
          error: {
            message: 'Validation failed',
            validation: Object.fromEntries(Object.entries(errors).filter(([_, v]) => Object.keys(v).length > 0)),
          },
        });
      }

      return next(new ApiError('Validation failed', httpStatus.BAD_REQUEST));
    }

    const { body, params, query } = result.data as {
      body?: unknown;
      params?: Record<string, string>;
      query?: Record<string, unknown>;
    };

    if (body !== undefined) {
      req.body = body;
    }

    if (params !== undefined) {
      req.params = params as typeof req.params;
    }

    if (query !== undefined) {
      Object.defineProperty(req, 'query', {
        value: query,
        writable: true,
        enumerable: true,
        configurable: true,
      });
    }

    return next();
  };
};

export default validate;
