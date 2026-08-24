import { Worker } from 'bullmq';
import { processCleanupJob } from '../processors/cleanup.processor.ts';
import type { CleanupJobData } from '../queues/cleanup.queue.ts';
import { QueueNames } from '../queues/name.ts';
import { queueConnection } from '../queues/options.ts';
import { bindWorkerEvents } from './events.ts';

export const cleanupWorker = new Worker<CleanupJobData>(QueueNames.CLEANUP, processCleanupJob, {
  ...queueConnection,
  concurrency: 1,
});

bindWorkerEvents(cleanupWorker, 'Cleanup');
