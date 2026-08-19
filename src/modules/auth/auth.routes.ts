import { createExpressRouter } from '../../helpers/route.ts';
import validate from '../../middleware/validate.ts';
import * as authController from './auth.controller.ts';
import * as authValidator from './auth.validator.ts';

const router = createExpressRouter();

router.post('/sign-in', validate(authValidator.signInValidation), authController.signIn);
router.post('/sign-up', validate(authValidator.signUpValidation), authController.signUp);

export default router;
