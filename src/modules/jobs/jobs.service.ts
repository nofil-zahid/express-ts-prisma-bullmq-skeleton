import { getQueueStatus, queues } from '../../jobs/index.ts';

export const getJobsStatus = async () => {
  return Promise.all(queues.map((queue) => getQueueStatus(queue)));
};
