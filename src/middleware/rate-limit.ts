import rateLimit from 'express-rate-limit';

const ONE_MINUTE = 60 * 1000;
const DEFAULT_LIMIT = 100;

export const apiRateLimit = rateLimit({
  windowMs: ONE_MINUTE,
  limit: DEFAULT_LIMIT,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please try again later.',
  },
});
