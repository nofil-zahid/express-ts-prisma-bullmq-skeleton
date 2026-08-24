import { cleanupQueue } from './cleanup.queue.ts';
import { emailQueue } from './email.queue.ts';
import { notificationQueue } from './notification.queue.ts';
import { reportQueue } from './report.queue.ts';

export * from './cleanup.queue.ts';
export * from './email.queue.ts';
export * from './name.ts';
export * from './notification.queue.ts';
export * from './options.ts';
export * from './report.queue.ts';

export const queues = [emailQueue, notificationQueue, reportQueue, cleanupQueue];

export const closeQueues = async () => {
  await Promise.all(queues.map((queue) => queue.close()));
};
