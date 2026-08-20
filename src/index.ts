import app from './app.ts';
import { envVars } from './config/env.ts';

const { PORT, NODE_ENV } = envVars;

const server = app.listen(PORT, () => {
  console.info(`[Server]: Running on http://localhost:${PORT} [${NODE_ENV}]`);
});

const shutdown = (signal: string, exitCode = 0) => {
  console.info(`[Server]: ${signal} received. Shutting down...`);

  server.close((error) => {
    if (error) {
      console.error('[Server]: Error during shutdown:', error);
      process.exit(1);
    }

    console.info('[Server]: Closed successfully');
    process.exit(exitCode);
  });
};

const unexpectedErrorHandler = (error: unknown) => {
  console.error('[Server]: Unexpected error:', error);
  shutdown('Unexpected error', 1);
};

process.on('uncaughtException', unexpectedErrorHandler);
process.on('unhandledRejection', unexpectedErrorHandler);

process.on('SIGTERM', () => {
  shutdown('SIGTERM');
});

process.on('SIGINT', () => {
  shutdown('SIGINT');
});
