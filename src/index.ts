import type { Server } from 'node:http';
import app from './app.ts';
import { envVars } from './config/env.ts';
import { redisClient } from './config/redis.ts';
import { connectDatabase, disconnectDatabase } from './database/prisma.ts';
import { closeQueues } from './jobs/index.ts';

const { PORT, NODE_ENV } = envVars;

let server: Server | null = null;

const startServer = async () => {
  await connectDatabase();

  server = app.listen(PORT, () => {
    console.info(`[Server]: Running on http://localhost:${PORT} [${NODE_ENV}]`);
  });
};

const shutdown = (signal: string, exitCode = 0) => {
  console.info(`[Server]: ${signal} received. Shutting down...`);

  server?.close(async (error) => {
    if (error) {
      console.error('[Server]: Error during shutdown:', error);
      process.exit(1);
    }

    await closeQueues();
    await redisClient.quit();
    await disconnectDatabase();

    console.info('[Server]: Closed successfully');
    process.exit(exitCode);
  });
};

const unexpectedErrorHandler = (error: unknown) => {
  console.error('[Server]: Unexpected error:', error);
  shutdown('Unexpected error', 1);
};

// biome-ignore lint/suspicious/noExplicitAny: <>
if ((import.meta as any).main) {
  startServer().catch((error: unknown) => {
    console.error('[Server]: Failed to start:', error);
    process.exit(1);
  });

  process.on('uncaughtException', unexpectedErrorHandler);
  process.on('unhandledRejection', unexpectedErrorHandler);

  process.once('SIGTERM', () => {
    shutdown('SIGTERM');
  });

  process.once('SIGINT', () => {
    shutdown('SIGINT');
  });
}
