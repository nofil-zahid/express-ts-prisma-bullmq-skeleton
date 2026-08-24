import type { Job } from 'bullmq';
import { ReportJobName } from '../queues/name.ts';
import type { ReportJobData } from '../queues/report.queue.ts';

export const processReportJob = async (job: Job<ReportJobData>) => {
  switch (job.name) {
    case ReportJobName.GENERATE: {
      const { reportType, filters, outputFormat, userId } = job.data;

      console.info(`[Processor]: Report job ${job.id}`, { reportType, userId, filters });

      // Generate and store the report, then notify the user.
      return {
        success: true,
        reportId: `rpt-${Date.now()}`,
        format: outputFormat,
      };
    }

    default:
      throw new Error(`Unknown report job: ${job.name}`);
  }
};
