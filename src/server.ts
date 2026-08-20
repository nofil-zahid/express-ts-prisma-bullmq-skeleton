import app from './app.ts';
import { envVars } from './config/env.ts';

const PORT = envVars.PORT;
const envMode = envVars.NODE_ENV;

const server = app.listen(PORT, () => {
  console.log(`[Server]: Running on http://localhost:${PORT} [${envMode}]`);
});

const exitHandler = () => {
  if (server) {
    server.close(() => {
      console.info('Server closed');
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
};

const unexpectedErrorHandler = (error: unknown) => {
  console.error(error);
  exitHandler();
};

process.on('uncaughtException', unexpectedErrorHandler);
process.on('unhandledRejection', unexpectedErrorHandler);

process.on('SIGTERM', () => {
  console.info('SIGTERM received');
  if (server) {
    server.close();
  }
});
