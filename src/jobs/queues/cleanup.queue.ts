import { type JobsOptions, Queue } from 'bullmq';
import { CleanupJobName, QueueNames } from './name.ts';
import { queueConnection } from './options.ts';

export interface CleanupJobData {
  entity: 'tokens' | 'sessions' | 'logs' | 'soft-deleted';
  olderThan?: Date;
  batchSize?: number;
}

export const cleanupQueue = new Queue<CleanupJobData>(QueueNames.CLEANUP, {
  ...queueConnection,
  defaultJobOptions: {
    attempts: 1,
    removeOnComplete: true,
    removeOnFail: true,
  },
});

export const addCleanupJob = (data: CleanupJobData, options?: JobsOptions) => {
  return cleanupQueue.add(CleanupJobName.RUN, data, options);
};
