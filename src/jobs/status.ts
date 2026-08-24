import type { Job, Queue } from 'bullmq';

const serializeJob = (job: Job) => ({
  id: job.id,
  name: job.name,
  data: job.data,
  progress: job.progress,
  attemptsMade: job.attemptsMade,
  timestamp: job.timestamp,
  processedOn: job.processedOn,
  finishedOn: job.finishedOn,
  failedReason: job.failedReason,
});

/** Snapshot of a queue: counts + currently processing / waiting / failed jobs. */
export const getQueueStatus = async (queue: Queue) => {
  const [counts, waiting, active, delayed, failed] = await Promise.all([
    queue.getJobCounts('waiting', 'active', 'delayed', 'completed', 'failed'),
    queue.getJobs(['waiting'], 0, 20),
    queue.getJobs(['active'], 0, 20),
    queue.getJobs(['delayed'], 0, 20),
    queue.getJobs(['failed'], 0, 20),
  ]);

  return {
    name: queue.name,
    counts,
    waiting: waiting.map(serializeJob),
    processing: active.map(serializeJob),
    delayed: delayed.map(serializeJob),
    failed: failed.map(serializeJob),
  };
};
