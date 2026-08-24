import { Worker } from 'bullmq';
import type { SendEmailOptions } from '../../modules/email/email.type.ts';
import { processSendEmail } from '../processors/email.processor.ts';
import { redis } from '../redis.ts';

export const emailWorker = new Worker<SendEmailOptions>(
  'email',
  async (job) => {
    switch (job.name) {
      case 'send-email':
        await processSendEmail(job.data);
        break;

      default:
        throw new Error(`Unknown email job: ${job.name}`);
    }
  },
  {
    connection: redis,
    concurrency: 5,
  },
);

emailWorker.on('completed', (job) => {
  console.info(`[Worker]: Email job completed - ${job.id}`);
});

emailWorker.on('failed', (job, error) => {
  console.error(`[Worker]: Email job failed - ${job?.id}`, error);
});
