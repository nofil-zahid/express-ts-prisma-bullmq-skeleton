import bcrypt from 'bcryptjs';
import httpStatus from 'http-status';
import { ApiError } from '../../utils/api-error.ts';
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
