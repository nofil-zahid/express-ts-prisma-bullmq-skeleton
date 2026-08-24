import type { DefaultJobOptions } from 'bullmq';
import { envVars } from '../../config/env.ts';
import { redisConnection } from '../../config/redis.ts';

export const queueConnection = {
  connection: redisConnection,
  prefix: envVars.BULL_PREFIX,
};

export const defaultJobOptions: DefaultJobOptions = {
  attempts: 3,
  backoff: {
    type: 'exponential',
    delay: 1000,
  },
  removeOnComplete: {
    age: 86_400,
  },
  removeOnFail: {
    age: 604_800,
  },
};
