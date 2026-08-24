import { Worker } from 'bullmq';
import { processReportJob } from '../processors/report.processor.ts';
import { QueueNames } from '../queues/name.ts';
import { queueConnection } from '../queues/options.ts';
import type { ReportJobData } from '../queues/report.queue.ts';
import { bindWorkerEvents } from './events.ts';

export const reportWorker = new Worker<ReportJobData>(QueueNames.REPORT, processReportJob, {
  ...queueConnection,
  concurrency: 2,
});

bindWorkerEvents(reportWorker, 'Report');
