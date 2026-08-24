import { type JobsOptions, Queue } from 'bullmq';
import { QueueNames, ReportJobName } from './name.ts';
import { queueConnection } from './options.ts';

export interface ReportJobData {
  reportType: 'users' | 'analytics' | 'audit';
  filters: Record<string, unknown>;
  outputFormat: 'csv' | 'pdf' | 'json';
  userId: string;
}

export const reportQueue = new Queue<ReportJobData>(QueueNames.REPORT, {
  ...queueConnection,
  defaultJobOptions: {
    attempts: 2,
    backoff: {
      type: 'fixed',
      delay: 5000,
    },
    removeOnComplete: {
      age: 3600,
    },
    removeOnFail: {
      age: 86_400,
    },
  },
});

export const addReportJob = (data: ReportJobData, options?: JobsOptions) => {
  return reportQueue.add(ReportJobName.GENERATE, data, options);
};
