import { cleanupWorker } from './cleanup.worker.ts';
import { emailWorker } from './email.worker.ts';
import { notificationWorker } from './notification.worker.ts';
import { reportWorker } from './report.worker.ts';

export const workers = [emailWorker, notificationWorker, reportWorker, cleanupWorker];

export const closeWorkers = async () => {
  await Promise.all(workers.map((worker) => worker.close()));
};

export { cleanupWorker, emailWorker, notificationWorker, reportWorker };
