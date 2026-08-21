import { createExpressRouter } from '../../helpers/route.ts';
import { authenticate } from '../../middleware/authenticate.ts';
import validate from '../../middleware/validate.ts';
import * as authController from './auth.controller.ts';
import * as authValidator from './auth.validator.ts';

const router = createExpressRouter();

router.post('/sign-in', validate(authValidator.signInValidation), authController.signIn);
router.post('/sign-up', validate(authValidator.signUpValidation), authController.signUp);
router.post('/forgot-password', validate(authValidator.forgotPasswordValidation), authController.forgotPassword);
router.post(
  '/reset-password',
  authenticate({ optional: true }),
  validate(authValidator.resetPasswordValidation),
  authController.resetPassword,
);
router.get('/verify-email', validate(authValidator.verifyEmailValidation), authController.verifyEmail);

export default router;
