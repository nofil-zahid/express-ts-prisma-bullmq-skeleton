import bcrypt from 'bcryptjs';
import httpStatus from 'http-status';
import { TokenType } from '../../database/generated/prisma/enums.ts';
import { addEmailJob } from '../../jobs/queues/email.queue.ts';
import { ApiError } from '../../utils/api-error.ts';
import * as emailService from '../email/email.service.ts';
import * as tokenService from '../token/token.service.ts';
import * as authRepository from './auth.repository.ts';
import type { ForgotPasswordType, ResetPasswordType, SignInType, SignUpType } from './auth.type.ts';

export const signUp = async (data: SignUpType) => {
  const existingEmail = await authRepository.findUserByEmail(data.email);

  if (existingEmail) {
    throw new ApiError('Email is already registered', httpStatus.CONFLICT);
  }

  const existingUsername = await authRepository.findUserByUsername(data.username);

  if (existingUsername) {
    throw new ApiError('Username is already taken', httpStatus.CONFLICT);
  }

  const hashedPassword = await bcrypt.hash(data.password, 12);

  const user = await authRepository.createUser({
    username: data.username,
    email: data.email,
    password: hashedPassword,
    fullName: data.fullName,
  });

  const { token: verifyEmailToken } = await tokenService.generateVerifyEmailToken(user);

  // Queue the email — the API returns immediately; `npm run dev:worker` sends it.
  await addEmailJob(
    {
      to: user.email,
      ...emailService.buildVerificationEmail(verifyEmailToken),
    },
    {
      jobId: `verify-email:${user.id}`,
    },
  );

  return user;
};

export const signIn = async (data: SignInType) => {
  const user = await authRepository.findUserByEmail(data.email);

  if (!user) {
    throw new ApiError('Invalid email or password', httpStatus.UNAUTHORIZED);
  }

  const isPasswordValid = await bcrypt.compare(data.password, user.password);

  if (!isPasswordValid) {
    throw new ApiError('Invalid email or password', httpStatus.UNAUTHORIZED);
  }

  if (!user.isEmailVerified) {
    throw new ApiError('Email is not verified yet', httpStatus.FORBIDDEN);
  }

  const tokens = await tokenService.generateAuthTokens(user);

  return { user, tokens };
};

export const forgotPassword = async (data: ForgotPasswordType) => {
  const user = await authRepository.findUserByEmail(data.email);

  if (!user) {
    throw new ApiError('User not found with this email', httpStatus.NOT_FOUND);
  }

  const { token } = await tokenService.generateResetPasswordToken(user);

  await addEmailJob({
    to: user.email,
    ...emailService.buildResetPasswordEmail(token),
  });
};

export const verifyEmail = async (token: string) => {
  const payload = tokenService.verifyToken(token, TokenType.VERIFY_EMAIL);

  if (payload.jti) {
    const tokenDoc = await tokenService.findTokenByIdAndUserId(payload.jti, payload.sub);
    if (!tokenDoc || tokenDoc.isBlacklisted || tokenDoc.expires < new Date()) {
      throw new ApiError('Invalid or expired verification token', httpStatus.UNAUTHORIZED);
    }
  }

  const user = await authRepository.findUserById(payload.sub);

  if (!user) {
    throw new ApiError('User not found', httpStatus.NOT_FOUND);
  }

  if (user.isEmailVerified) {
    throw new ApiError('Email is already verified', httpStatus.BAD_REQUEST);
  }

  const updatedUser = await authRepository.updateUser(user.id, { isEmailVerified: true });

  await tokenService.deleteTokensByUserId(user.id, TokenType.VERIFY_EMAIL);

  return updatedUser;
};

export const resetPassword = async (data: ResetPasswordType & { token?: string | undefined; userId?: string | undefined }) => {
  if (data.password !== data.confirmPassword) {
    throw new ApiError('Passwords do not match', httpStatus.BAD_REQUEST);
  }

  let targetUserId = data.userId;

  if (data.token) {
    const payload = tokenService.verifyToken(data.token, TokenType.RESET_PASSWORD);

    if (payload.jti) {
      const tokenDoc = await tokenService.findTokenByIdAndUserId(payload.jti, payload.sub);
      if (!tokenDoc || tokenDoc.isBlacklisted || tokenDoc.expires < new Date()) {
        throw new ApiError('Invalid or expired reset password token', httpStatus.UNAUTHORIZED);
      }
    }

    targetUserId = payload.sub;
  } else if (!data.currentPassword) {
    throw new ApiError('Current password is required', httpStatus.BAD_REQUEST);
  }

  if (!targetUserId) {
    throw new ApiError('Authentication required or reset token is missing', httpStatus.UNAUTHORIZED);
  }

  const user = await authRepository.findUserById(targetUserId);

  if (!user) {
    throw new ApiError('User not found', httpStatus.NOT_FOUND);
  }

  if (!data.token) {
    const isCurrentPasswordValid = await bcrypt.compare(data.currentPassword as string, user.password);
    if (!isCurrentPasswordValid) {
      throw new ApiError('Incorrect current password', httpStatus.UNAUTHORIZED);
    }
  }

  const hashedPassword = await bcrypt.hash(data.password, 12);

  await authRepository.updateUser(user.id, {
    password: hashedPassword,
    passwordVersion: { increment: 1 },
  });

  await tokenService.deleteTokensByUserId(user.id, TokenType.RESET_PASSWORD);
};
