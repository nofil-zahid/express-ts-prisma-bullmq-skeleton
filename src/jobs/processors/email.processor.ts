import type { Job } from 'bullmq';
import * as emailService from '../../modules/email/email.service.ts';
import type { EmailJobData } from '../queues/email.queue.ts';
import { EmailJobName } from '../queues/name.ts';

export const processEmailJob = async (job: Job<EmailJobData>) => {
  switch (job.name) {
    case EmailJobName.SEND:
    case EmailJobName.SEND_VERIFICATION:
    case EmailJobName.SEND_RESET_PASSWORD:
    case EmailJobName.SEND_WELCOME:
    case EmailJobName.SEND_PASSWORD_CHANGED:
    case EmailJobName.SEND_INVITATION: {
      const { to, subject, html, text } = job.data;

      console.info(`[Processor]: Sending email job ${job.id}`, { to, subject, jobName: job.name });
      await job.updateProgress(25);

      await emailService.sendEmail(to, subject, html, text);
      await job.updateProgress(100);

      return { success: true };
    }

    default:
      throw new Error(`Unknown email job: ${job.name}`);
  }
};
