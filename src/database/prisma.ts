import { PrismaPg } from '@prisma/adapter-pg';
import { envVars } from '../config/env.ts';
import { PrismaClient } from './generated/prisma/client.ts';
import { softDeleteExtension } from './prisma-soft-deletion.ts';

const adapter = new PrismaPg({
  connectionString: envVars.DATABASE_URL,
});

const prismaClient = new PrismaClient({
  adapter,
  log: ['error', 'warn'],
});

export const prisma = prismaClient.$extends(softDeleteExtension);

export const connectDatabase = async () => {
  await prisma.$connect();

  console.info('[Database]: Connected to PostgreSQL');
};

export const disconnectDatabase = async () => {
  await prisma.$disconnect();

  console.info('[Database]: Disconnected from PostgreSQL');
};
