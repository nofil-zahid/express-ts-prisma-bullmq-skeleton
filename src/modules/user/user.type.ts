import type { z } from 'zod';
import type * as userValidator from './user.validator.ts';

export type UpdateUserType = z.infer<typeof userValidator.updateUserValidation>['body'];
export type GetUsersQueryType = z.infer<typeof userValidator.getUsersValidation>['query'];
