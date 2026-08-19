import type { RequestHandler } from 'express';

export const apiLogger: RequestHandler = (req, res, next) => {
  const start = process.hrtime.bigint();

  res.on('finish', () => {
    const duration = Number(process.hrtime.bigint() - start) / 1_000_000;
    console.log(`[API]: [${req.method}] ${req.originalUrl.split('?')[0]} - ${duration.toFixed(2)}ms - [${res.statusCode}]`);
  });

  next();
};
