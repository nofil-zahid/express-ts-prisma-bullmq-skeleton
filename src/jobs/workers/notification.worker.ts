import { Worker } from 'bullmq';
import { processNotificationJob } from '../processors/notification.processor.ts';
import { QueueNames } from '../queues/name.ts';
import type { NotificationJobData } from '../queues/notification.queue.ts';
import { queueConnection } from '../queues/options.ts';
import { bindWorkerEvents } from './events.ts';

export const notificationWorker = new Worker<NotificationJobData>(QueueNames.NOTIFICATION, processNotificationJob, {
  ...queueConnection,
  concurrency: 10,
  limiter: {
    max: 50,
    duration: 1000,
  },
});

bindWorkerEvents(notificationWorker, 'Notification');
