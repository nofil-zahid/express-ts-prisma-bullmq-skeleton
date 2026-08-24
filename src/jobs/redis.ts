// @ts-expect-error
const IORedis = require('ioredis');

import { envVars } from '../config/env.ts';

export const redis = new IORedis(envVars.REDIS_URL, {
  maxRetriesPerRequest: null,
});

redis.on('connect', () => {
  console.info('[Redis]: Connected');
});

redis.on('error', (error: unknown) => {
  console.error('[Redis]: Error', error);
});
