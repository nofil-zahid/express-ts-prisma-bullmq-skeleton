import { z } from 'zod';

export const signInValidation = z
  .object({
    body: z.object({
      email: z.email(),
      password: z.string().min(6),
    }),
  });

export const signUpValidation = z
  .object({
    body: z.object({
      email: z.email(),
      password: z.string().min(6),
      username: z.string().min(3),
    }),
  });
