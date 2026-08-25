import { describe, expect, it } from '@jest/globals';
import { getUsersValidation, updateUserValidation } from './user.validator.ts';

describe('updateUserValidation', () => {
  it('accepts a valid full name update', () => {
    const result = updateUserValidation.safeParse({
      body: { fullName: 'Ada Lovelace' },
    });

    expect(result.success).toBe(true);
  });

  it('accepts a valid username update', () => {
    const result = updateUserValidation.safeParse({
      body: { username: 'ada.lovelace' },
    });

    expect(result.success).toBe(true);
  });

  it('requires at least one field', () => {
    const result = updateUserValidation.safeParse({ body: {} });

    expect(result.success).toBe(false);
  });

  it('rejects an invalid username', () => {
    const result = updateUserValidation.safeParse({
      body: { username: 'ab' },
    });

    expect(result.success).toBe(false);
  });
});

describe('getUsersValidation', () => {
  it('applies default pagination values', () => {
    const result = getUsersValidation.safeParse({ query: {} });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.query).toEqual({ page: 1, limit: 10 });
    }
  });

  it('coerces page and limit from strings', () => {
    const result = getUsersValidation.safeParse({
      query: { page: '2', limit: '25', search: 'ada' },
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.query).toEqual({ page: 2, limit: 25, search: 'ada' });
    }
  });

  it('rejects a limit above 100', () => {
    const result = getUsersValidation.safeParse({
      query: { limit: '101' },
    });

    expect(result.success).toBe(false);
  });
});
