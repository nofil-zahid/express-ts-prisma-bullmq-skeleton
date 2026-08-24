import { PERMISSIONS, type Permission } from '../constants/permission.ts';
import type { User } from '../database/generated/prisma/client.ts';

export const hasPermission = (user: User | undefined, permission: Permission) => {
  if (!user) return false;
  return PERMISSIONS[user.role].includes(permission);
};
