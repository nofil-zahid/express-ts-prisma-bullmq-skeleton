import bcrypt from 'bcryptjs';
import httpStatus from 'http-status';
import { TokenType } from '../../database/generated/prisma/enums.ts';
import { ApiError } from '../../utils/api-error.ts';
import * as emailService from '../email/email.service.ts';
import * as tokenService from '../token/token.service.ts';
import * as authRepository from './auth.repository.ts';
import type { SignInType, SignUpType } from './auth.type.ts';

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
  await emailService.sendVerificationEmail(user.email, verifyEmailToken);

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

  const tokens = await tokenService.generateAuthTokens(user);

  return { user, tokens };
};

export const verifyEmail = async (token: string) => {
  const payload = tokenService.verifyToken(token, TokenType.VERIFY_EMAIL);

  if (payload.jti) {
    const tokenDoc = await tokenService.findTokenByIdAndUserId(payload.jti, payload.sub);
    console.log('tokenDoc ->', tokenDoc);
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

export const resetPassword = async (data: { token: string; password: string; confirmPassword: string }) => {
  const token = tokenService.verifyToken(data.token, TokenType.RESET_PASSWORD);

  if (data.password !== data.confirmPassword) {
    throw new ApiError('Passwords do not match', httpStatus.BAD_REQUEST);
  }

  // if (!token.userId) {
  //   throw new ApiError('Invalid token', httpStatus.UNAUTHORIZED);
  // }

  // await authRepository.updateUser(token.userId, {
  //   password: hashedPassword,
  //   ...(token.version !== undefined ? { passwordVersion: token.version } : { passwordVersion: { increment: 1 } }),
  // });

  // await tokenService.deleteTokensByUserId(token.userId, TokenType.RESET_PASSWORD);
};
