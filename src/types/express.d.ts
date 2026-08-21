import type { User } from '../database/generated/prisma/client.ts';

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}
