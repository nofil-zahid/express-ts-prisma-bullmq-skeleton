import { z } from 'zod';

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

export const updateUserValidation = z.object({
  body: z
    .object({
      fullName: fullNameSchema.optional(),
      username: usernameSchema.optional(),
    })
    .refine((data) => Object.keys(data).length > 0, 'At least one field must be provided to update'),
});

export const getUsersValidation = z.object({
  query: z
    .object({
      page: z.coerce.number().int().positive().default(1),
      limit: z.coerce.number().int().positive().max(100).default(10),
      search: z.string().optional(),
    })
    .optional(),
});
