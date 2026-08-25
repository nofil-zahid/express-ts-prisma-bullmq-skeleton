import { type JobsOptions, Queue } from 'bullmq';
import { defaultJobOptions, queueConnection } from './options.ts';

/**
 * Generic helper to create a BullMQ queue with default connection and job options.
 *
 * @param name - Queue name.
 * @param overrides - Optional overrides for connection or job options.
 * @returns A BullMQ Queue instance typed with the payload type.
 */
export const createQueue = <T>(
  name: string,
  overrides?: Partial<{ connection: typeof queueConnection; defaultJobOptions: JobsOptions }>,
): Queue<T> => {
  const { connection = queueConnection, defaultJobOptions: jobOptions = defaultJobOptions } = overrides ?? {};
  return new Queue<T>(name, { ...connection, defaultJobOptions: jobOptions });
};
