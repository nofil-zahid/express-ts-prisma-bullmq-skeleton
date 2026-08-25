import { describe, expect, it } from '@jest/globals';
import { isDisposableEmail } from './disposable-email.ts';

describe('isDisposableEmail', () => {
  it('detects known disposable domains', () => {
    expect(isDisposableEmail('user@mailinator.com')).toBe(true);
    expect(isDisposableEmail('user@yopmail.com')).toBe(true);
    expect(isDisposableEmail('user@10minutemail.com')).toBe(true);
  });

  it('is case-insensitive on the domain', () => {
    expect(isDisposableEmail('user@Mailinator.COM')).toBe(true);
  });

  it('allows regular email providers', () => {
    expect(isDisposableEmail('user@gmail.com')).toBe(false);
    expect(isDisposableEmail('ada@example.org')).toBe(false);
  });

  it('returns false when the address has no domain', () => {
    expect(isDisposableEmail('not-an-email')).toBe(false);
    expect(isDisposableEmail('')).toBe(false);
  });
});
