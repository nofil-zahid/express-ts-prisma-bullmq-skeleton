import { Role } from '../database/generated/prisma/enums.ts';

type Operations = 'create' | 'read' | 'update' | 'delete';
type Resources = 'user' | 'product' | 'order';

export type Permission = `${Operations}:${Resources}`;

export const PERMISSIONS: Record<Role, readonly Permission[]> = {
  [Role.ADMIN]: [],
  [Role.USER]: [],
} as const;
