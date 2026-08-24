import { type JobsOptions, Queue } from 'bullmq';
import { EmailJobName, QueueNames } from './name.ts';
import { defaultJobOptions, queueConnection } from './options.ts';

export interface EmailJobData {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
}

export const emailQueue = new Queue<EmailJobData>(QueueNames.EMAIL, {
  ...queueConnection,
  defaultJobOptions,
});

/** Enqueue an email to be sent by the worker process (`npm run dev:worker`). */
export const addEmailJob = (data: EmailJobData, options?: JobsOptions) => {
  return emailQueue.add(EmailJobName.SEND, data, options);
};
