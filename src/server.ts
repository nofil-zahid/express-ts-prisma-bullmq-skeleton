import app from './app';

const PORT = process.env.PORT || 8080;
const env = process.env.NODE_ENV || 'development';

const server = app.listen(PORT, () => {
  console.log(`[Server]: Running on http://localhost:${PORT} [${env}]`);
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
