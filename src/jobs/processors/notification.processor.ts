import type { Job } from 'bullmq';
import { NotificationJobName } from '../queues/name.ts';
import type { NotificationJobData } from '../queues/notification.queue.ts';

export const processNotificationJob = async (job: Job<NotificationJobData>) => {
  switch (job.name) {
    case NotificationJobName.SEND: {
      const { userId, type, title, message } = job.data;

      console.info(`[Processor]: Notification job ${job.id}`, { userId, type, title });

      // Wire your notification service here.
      switch (type) {
        case 'email':
        case 'push':
        case 'sms':
          console.info(`[Processor]: ${type} notification stub`, { userId, message });
          break;
        default:
          throw new Error(`Unsupported notification type: ${type}`);
      }

      return { success: true };
    }

    default:
      throw new Error(`Unknown notification job: ${job.name}`);
  }
};
