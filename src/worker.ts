import { redisClient } from './config/redis.ts';
import { closeWorkers } from './jobs/workers/index.ts';

console.info('[Worker]: Started');

let isShuttingDown = false;

const shutdown = async (signal: string, exitCode = 0) => {
  if (isShuttingDown) {
    console.info('[Worker]: Shutdown already in progress');
    return;
  }

  isShuttingDown = true;

  console.info(`[Worker]: ${signal} received. Shutting down...`);

  try {
    await closeWorkers();
    await redisClient.quit();

    console.info('[Worker]: Closed successfully');
    process.exitCode = exitCode;
  } catch (error) {
    console.error('[Worker]: Error during shutdown:', error);
    process.exitCode = 1;
  }
};

process.once('SIGTERM', () => {
  void shutdown('SIGTERM');
});

process.once('SIGINT', () => {
  void shutdown('SIGINT');
});
