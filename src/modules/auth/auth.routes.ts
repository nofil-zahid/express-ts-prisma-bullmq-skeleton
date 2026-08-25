import { createExpressRouter } from '../../helpers/route.ts';
import validate from '../../middleware/validate.ts';
import { signIn, signUp } from './auth.controller.ts';
import { signInValidation, signUpValidation } from './auth.validator.ts';

const router = createExpressRouter();

router.post('/sign-in', validate(signInValidation), signIn);

router.post('/sign-up', validate(signUpValidation), signUp);

export default router;
