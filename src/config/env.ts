import { z } from 'zod';

const envSchema = z.object({
  // SERVER CONFIGURATION
  NODE_ENV: z.enum(['production', 'development', 'test']),
  PORT: z.coerce.number().default(5000),
  BASEURL: z.url().optional(),
  BACKEND_BASEURL: z.url().optional(),

  // DATABASE CONFIGURATION
  // DB_HOST: z.string(),
  // DB_PORT: z.number(),
  // DB_USER: z.string(),
  // DB_NAME: z.string(),
  // DB_PASSWORD: z.string(),
  // DB_CERTIFICATE_AUTHORITY: z.string().optional().default(''),
});

export const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error('❌ Invalid environment variables:', result.error.issues);
  process.exit(1);
}

export const envVars = result.data;
