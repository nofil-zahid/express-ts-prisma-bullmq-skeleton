import { describe, expect, it } from '@jest/globals';
import type { User } from '../database/generated/prisma/client.ts';
import { Role } from '../database/generated/prisma/enums.ts';
import { hasPermission } from './permission.ts';

const asUser = (role: User['role']): User => ({ role }) as User;

describe('hasPermission', () => {
  it('returns false when no user is provided', () => {
    expect(hasPermission(undefined, 'read:user')).toBe(false);
  });

  it('returns false when the role has no matching permission', () => {
    expect(hasPermission(asUser(Role.USER), 'read:user')).toBe(false);
    expect(hasPermission(asUser(Role.ADMIN), 'delete:user')).toBe(false);
  });
});
