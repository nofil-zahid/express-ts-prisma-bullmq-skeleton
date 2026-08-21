import { z } from 'zod';
import { envVars } from '../../config/env.ts';
import { isDisposableEmail } from '../../helpers/disposable-email.ts';

const jwtSchema = z
  .string()
  .regex(/^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/, 'Invalid JWT format. Auth Validation Failed.');

const emailSchema = z
  .email('Invalid email address')
  .refine(
    (email) => envVars.NODE_ENV !== 'production' || !isDisposableEmail(email),
    'Disposable email addresses are not allowed in production',
  );

const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters long')
  .max(128, 'Password must not exceed 128 characters')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/\d/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character');

const usernameSchema = z
  .string()
  .min(3, 'Username must be at least 3 characters long')
  .max(30, 'Username must not exceed 30 characters')
  .regex(/^[a-zA-Z0-9_.]+$/, 'Username can only contain letters, numbers, underscores, and dots')
  .regex(/^[a-zA-Z0-9]/, 'Username must start with a letter or number');

const fullNameSchema = z
  .string()
  .min(2, 'Full name must be at least 2 characters long')
  .max(100, 'Full name must not exceed 100 characters')
  .regex(/^[a-zA-Z ]+$/, 'Full name can only contain letters and spaces')
  .regex(/^[a-zA-Z]/, 'Full name must start with a letter');

export const signInValidation = z.object({
  body: z.object({
    email: emailSchema,
    password: passwordSchema,
  }),
});

export const signUpValidation = z.object({
  body: z.object({
    email: emailSchema,
    password: passwordSchema,
    username: usernameSchema,
    fullName: fullNameSchema,
  }),
});

export const forgotPasswordValidation = z.object({
  body: z.object({
    email: emailSchema,
  }),
});

export const resetPasswordValidation = z.object({
  body: z.object({
    password: passwordSchema,
    currentPassword: passwordSchema.optional(),
    confirmPassword: passwordSchema,
  }),
  query: z.object({
    token: jwtSchema.optional(),
  }),
});

export const verifyEmailValidation = z.object({
  query: z.object({
    token: jwtSchema,
  }),
});
