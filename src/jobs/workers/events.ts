import type { Worker } from 'bullmq';

export const bindWorkerEvents = (worker: Worker, label: string) => {
  worker.on('active', (job) => {
    console.info(`[Worker]: ${label} job active - ${job.id} (${job.name})`);
  });

  worker.on('completed', (job) => {
    console.info(`[Worker]: ${label} job completed - ${job.id}`);
  });

  worker.on('failed', (job, error) => {
    console.error(`[Worker]: ${label} job failed - ${job?.id}`, error);
  });

  worker.on('error', (error) => {
    console.error(`[Worker]: ${label} worker error`, error);
  });
};
