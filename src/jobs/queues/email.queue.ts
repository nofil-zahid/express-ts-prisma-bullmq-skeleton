import type { JobsOptions } from 'bullmq';
import * as emailService from '../../modules/email/email.service.ts';
import { createQueue } from './base.queue.ts';
import { EmailJobName, QueueNames } from './name.ts';
import { defaultJobOptions } from './options.ts';

export interface EmailJobData {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
}

export const emailQueue = createQueue<EmailJobData>(QueueNames.EMAIL, {
  defaultJobOptions,
});

export const addEmailJob = (
  data: EmailJobData,
  options?: JobsOptions,
  name: (typeof EmailJobName)[keyof typeof EmailJobName] = EmailJobName.SEND,
) => {
  return emailQueue.add(name, data, options);
};

const replaceExistingJob = async (jobId: string) => {
  const existing = await emailQueue.getJob(jobId);
  if (existing) {
    await existing.remove().catch(() => undefined);
  }
};

export const addVerificationEmailJob = async (to: string, token: string) => {
  const jobId = `verify-email:${to}`;
  await replaceExistingJob(jobId);

  return addEmailJob(
    {
      to,
      ...emailService.buildVerificationEmail(token),
    },
    { jobId },
    EmailJobName.SEND_VERIFICATION,
  );
};

export const addResetPasswordEmailJob = async (to: string, token: string) => {
  const jobId = `reset-password:${to}`;
  await replaceExistingJob(jobId);

  return addEmailJob(
    {
      to,
      ...emailService.buildResetPasswordEmail(token),
    },
    { jobId },
    EmailJobName.SEND_RESET_PASSWORD,
  );
};
