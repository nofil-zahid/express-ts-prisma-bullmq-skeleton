import type { z } from 'zod';
import type * as authValidator from './auth.validator.ts';

export type SignInType = z.infer<typeof authValidator.signInValidation>['body'];
export type SignUpType = z.infer<typeof authValidator.signUpValidation>['body'];
export type ForgotPasswordType = z.infer<typeof authValidator.forgotPasswordValidation>['body'];
export type ResetPasswordType = z.infer<typeof authValidator.resetPasswordValidation>['body'];
export type ResetPasswordQueryType = z.infer<typeof authValidator.resetPasswordValidation>['query'];
export type VerifyEmailType = z.infer<typeof authValidator.verifyEmailValidation>['query'];
