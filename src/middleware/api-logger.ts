import type { RequestHandler } from 'express';

export const apiLogger: RequestHandler = (req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    const logMessage = {
      method: req.method,
      url: req.originalUrl.split('?')[0],
      duration,
      statusCode: res.statusCode,
    };
    console.log(`[API]: [${logMessage.method}] ${logMessage.url} - ${logMessage.duration}ms - [${logMessage.statusCode}]`);
  });
  next();
};
