import { type JobsOptions, Queue } from 'bullmq';
import { NotificationJobName, QueueNames } from './name.ts';
import { defaultJobOptions, queueConnection } from './options.ts';

export interface NotificationJobData {
  userId: string;
  type: 'email' | 'push' | 'sms';
  title: string;
  message: string;
  data?: Record<string, unknown>;
}

export const notificationQueue = new Queue<NotificationJobData>(QueueNames.NOTIFICATION, {
  ...queueConnection,
  defaultJobOptions,
});

export const addNotificationJob = (data: NotificationJobData, options?: JobsOptions) => {
  return notificationQueue.add(NotificationJobName.SEND, data, options);
};
