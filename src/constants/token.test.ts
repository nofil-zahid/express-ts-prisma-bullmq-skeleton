import { describe, expect, it } from '@jest/globals';
import {
  ACCESS_TOKEN_EXPIRATION_MS,
  REFRESH_TOKEN_EXPIRATION_MS,
  RESET_PASSWORD_EXPIRATION_MS,
  VERIFY_EMAIL_EXPIRATION_MS,
} from './token.ts';

describe('token expiration constants', () => {
  it('defines access tokens as 30 minutes', () => {
    expect(ACCESS_TOKEN_EXPIRATION_MS).toBe(30 * 60 * 1000);
  });

  it('defines refresh tokens as 30 days', () => {
    expect(REFRESH_TOKEN_EXPIRATION_MS).toBe(30 * 24 * 60 * 60 * 1000);
  });

  it('defines email verification tokens as 24 hours', () => {
    expect(VERIFY_EMAIL_EXPIRATION_MS).toBe(24 * 60 * 60 * 1000);
  });

  it('defines password reset tokens as 10 minutes', () => {
    expect(RESET_PASSWORD_EXPIRATION_MS).toBe(10 * 60 * 1000);
  });
});
