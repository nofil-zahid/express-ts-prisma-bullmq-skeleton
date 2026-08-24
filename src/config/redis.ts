import { Redis } from 'ioredis';
import { envVars } from './env.ts';

/** Shared by BullMQ queues/workers. `maxRetriesPerRequest` must be `null` for blocking commands. */
export const redisConnection = {
  host: envVars.REDIS_HOST,
  port: envVars.REDIS_PORT,
  ...(envVars.REDIS_PASSWORD ? { password: envVars.REDIS_PASSWORD } : {}),
  maxRetriesPerRequest: null,
};

export const redisClient = new Redis(redisConnection);

redisClient.on('connect', () => {
  console.info('[Redis]: Connected successfully');
});

redisClient.on('error', (error: unknown) => {
  console.error('[Redis]: Connection error:', error);
});
