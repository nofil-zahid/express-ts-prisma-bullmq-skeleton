import type { Server } from 'node:http';
import app from './app.ts';
import { envVars } from './config/env.ts';
import { redisClient } from './config/redis.ts';
import { connectDatabase, disconnectDatabase } from './database/prisma.ts';
import { closeQueues } from './jobs/index.ts';

const { PORT, NODE_ENV } = envVars;

let server: Server | null = null;
let isShuttingDown = false;

const startServer = async () => {
  await connectDatabase();

  server = app.listen(PORT, () => {
    console.info(`[Server]: Running on http://localhost:${PORT} [${NODE_ENV}]`);
  });
};

const shutdown = async (signal: string, exitCode = 0) => {
  if (isShuttingDown) {
    console.info('[Server]: Shutdown already in progress');
    return;
  }

  isShuttingDown = true;

  console.info(`[Server]: ${signal} received. Shutting down...`);

  try {
    if (server) {
      await new Promise<void>((resolve, reject) => {
        server?.close((error) => {
          if (error) {
            reject(error);
            return;
          }

          resolve();
        });
      });
    }

    await closeQueues();
    await redisClient.quit();
    await disconnectDatabase();

    console.info('[Server]: Closed successfully');
    process.exitCode = exitCode;
  } catch (error) {
    console.error('[Server]: Error during shutdown:', error);
    process.exitCode = 1;
  }
};

const unexpectedErrorHandler = (error: unknown) => {
  console.error('[Server]: Unexpected error:', error);
  void shutdown('Unexpected error', 1);
};

// biome-ignore lint/suspicious/noExplicitAny: <>
if ((import.meta as any).main) {
  startServer().catch((error: unknown) => {
    console.error('[Server]: Failed to start:', error);
    process.exitCode = 1;
  });

  process.once('uncaughtException', (error) => {
    unexpectedErrorHandler(error);
  });

  process.once('unhandledRejection', (error) => {
    unexpectedErrorHandler(error);
  });

  process.once('SIGTERM', () => {
    void shutdown('SIGTERM');
  });

  process.once('SIGINT', () => {
    void shutdown('SIGINT');
  });
}
