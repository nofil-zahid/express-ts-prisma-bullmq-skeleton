import { z } from 'zod';

const envSchema = z.object({
  // SERVER CONFIGURATION
  NODE_ENV: z.enum(['production', 'development', 'test']),
  PORT: z.coerce.number().default(5000),
  BASEURL: z.url().optional(),
  BACKEND_BASEURL: z.url().optional(),

  FRONTEND_BASEURL: z.url().optional(),

  // DATABASE CONFIGURATION
  DATABASE_URL: z.string(),

  // JWT CONFIGURATION
  TOKEN_SECRET: z.string(),

  // EMAIL CONFIGURATION
  // (NODEMAILER)
  SMTP_HOST: z.string(),
  SMTP_PORT: z.coerce.number(),
  SMTP_USERNAME: z.string(),
  SMTP_PASSWORD: z.string(),
  EMAIL_FROM: z.string().optional(),

  // REDIS
  REDIS_URL: z.url(),
});

export const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error('❌ Invalid environment variables:', result.error.issues);
  process.exit(1);
}

export const envVars = result.data;
