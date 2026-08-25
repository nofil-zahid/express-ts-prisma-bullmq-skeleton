import type { Config } from 'jest';

process.env.NODE_ENV ??= 'test';
process.env.PORT ??= '5000';
process.env.DATABASE_URL ??= 'postgresql://test:test@localhost:5432/test';
process.env.TOKEN_SECRET ??= 'test-token-secret';
process.env.SMTP_HOST ??= 'localhost';
process.env.SMTP_PORT ??= '587';
process.env.SMTP_USERNAME ??= 'test';
process.env.SMTP_PASSWORD ??= 'test';
process.env.REDIS_HOST ??= 'localhost';
process.env.REDIS_PORT ??= '6379';

const config: Config = {
  testEnvironment: 'node',
  extensionsToTreatAsEsm: ['.ts'],
  clearMocks: true,
  setupFiles: ['<rootDir>/jest.setup.ts'],
  testMatch: ['<rootDir>/src/**/*.test.ts'],
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.ts$': '$1',
  },
  transform: {
    '^.+\\.ts$': [
      '@swc/jest',
      {
        jsc: {
          parser: { syntax: 'typescript' },
          target: 'esnext',
        },
        module: { type: 'es6' },
      },
    ],
  },
};

export default config;
