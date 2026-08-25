import { z } from 'zod';

const envSchema = z.object({
  // SERVER CONFIGURATION
  NODE_ENV: z.enum(['production', 'development', 'test']),
  PORT: z.number().default(3000),
  BASEURL: z.url(),
  BACKEND_BASEURL: z.url(),

  // DATABASE CONFIGURATION
  DB_HOST: z.string(),
  DB_PORT: z.string(),
  DB_USER: z.string(),
  DB_NAME: z.string(),
  DB_PASSWORD: z.string(),
  DB_CERTIFICATE_AUTHORITY: z.string().optional().default(''),
});

export const envParsed = envSchema.parse(process.env);
