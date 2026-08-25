import { describe, expect, it } from '@jest/globals';
import {
  forgotPasswordValidation,
  resetPasswordValidation,
  signInValidation,
  signUpValidation,
  verifyEmailValidation,
} from './auth.validator.ts';

const validPassword = 'Passw0rd!';
const validJwt = 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyIn0.signature';

describe('signInValidation', () => {
  it('accepts a valid email and password', () => {
    const result = signInValidation.safeParse({
      body: { email: 'ada@example.com', password: validPassword },
    });

    expect(result.success).toBe(true);
  });

  it('rejects an invalid email', () => {
    const result = signInValidation.safeParse({
      body: { email: 'not-an-email', password: validPassword },
    });

    expect(result.success).toBe(false);
  });

  it('rejects a password that is too short or missing complexity', () => {
    const result = signInValidation.safeParse({
      body: { email: 'ada@example.com', password: 'password' },
    });

    expect(result.success).toBe(false);
  });
});

describe('signUpValidation', () => {
  const validBody = {
    email: 'ada@example.com',
    password: validPassword,
    username: 'ada_lovelace',
    fullName: 'Ada Lovelace',
  };

  it('accepts a complete valid payload', () => {
    expect(signUpValidation.safeParse({ body: validBody }).success).toBe(true);
  });

  it('rejects a username that starts with a special character', () => {
    const result = signUpValidation.safeParse({
      body: { ...validBody, username: '_ada' },
    });

    expect(result.success).toBe(false);
  });

  it('rejects a full name that contains numbers', () => {
    const result = signUpValidation.safeParse({
      body: { ...validBody, fullName: 'Ada 2' },
    });

    expect(result.success).toBe(false);
  });
});

describe('forgotPasswordValidation', () => {
  it('requires a valid email', () => {
    expect(forgotPasswordValidation.safeParse({ body: { email: 'ada@example.com' } }).success).toBe(true);
    expect(forgotPasswordValidation.safeParse({ body: { email: 'ada' } }).success).toBe(false);
  });
});

describe('resetPasswordValidation', () => {
  it('accepts matching password fields and an optional jwt', () => {
    const result = resetPasswordValidation.safeParse({
      body: {
        password: validPassword,
        confirmPassword: validPassword,
      },
      query: { token: validJwt },
    });

    expect(result.success).toBe(true);
  });

  it('rejects a malformed jwt token', () => {
    const result = resetPasswordValidation.safeParse({
      body: {
        password: validPassword,
        confirmPassword: validPassword,
      },
      query: { token: 'not-a-jwt' },
    });

    expect(result.success).toBe(false);
  });
});

describe('verifyEmailValidation', () => {
  it('requires a jwt query token', () => {
    expect(verifyEmailValidation.safeParse({ query: { token: validJwt } }).success).toBe(true);
    expect(verifyEmailValidation.safeParse({ query: { token: 'token' } }).success).toBe(false);
  });
});
