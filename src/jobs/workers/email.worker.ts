import { Worker } from 'bullmq';
import { envVars } from '../../config/env.ts';
import { processEmailJob } from '../processors/email.processor.ts';
import type { EmailJobData } from '../queues/email.queue.ts';
import { QueueNames } from '../queues/name.ts';
import { queueConnection } from '../queues/options.ts';
import { bindWorkerEvents } from './events.ts';

export const emailWorker = new Worker<EmailJobData>(QueueNames.EMAIL, processEmailJob, {
  ...queueConnection,
  concurrency: envVars.JOB_CONCURRENCY,
  limiter: {
    max: 100,
    duration: 60_000,
  },
});

bindWorkerEvents(emailWorker, 'Email');
