import type { Job } from 'bullmq';
import type { CleanupJobData } from '../queues/cleanup.queue.ts';
import { CleanupJobName } from '../queues/name.ts';

export const processCleanupJob = async (job: Job<CleanupJobData>) => {
  switch (job.name) {
    case CleanupJobName.RUN: {
      const { entity, olderThan, batchSize } = job.data;

      console.info(`[Processor]: Cleanup job ${job.id}`, { entity, olderThan, batchSize });

      // Delete expired tokens / soft-deleted rows / old logs here.
      return { success: true };
    }

    default:
      throw new Error(`Unknown cleanup job: ${job.name}`);
  }
};
