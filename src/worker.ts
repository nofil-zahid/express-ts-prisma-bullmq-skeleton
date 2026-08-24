import { redisClient } from './config/redis.ts';
import { closeWorkers } from './jobs/workers/index.ts';

console.info('[Worker]: Started');

const shutdown = async (signal: string) => {
  console.info(`[Worker]: ${signal} received, closing workers...`);
  await closeWorkers();
  await redisClient.quit();
  console.info('[Worker]: Closed');
  process.exit(0);
};

process.on('SIGTERM', () => {
  void shutdown('SIGTERM');
});

process.on('SIGINT', () => {
  void shutdown('SIGINT');
});
