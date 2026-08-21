import { createExpressRouter } from '../../helpers/route.ts';
import { authenticate } from '../../middleware/authenticate.ts';
import { authorize } from '../../middleware/authorize.ts';
import validate from '../../middleware/validate.ts';
import * as userController from './user.controller.ts';
import * as userValidator from './user.validator.ts';

const router = createExpressRouter();

router.use(authenticate());

router
  .route('/')
  .get(authorize(), validate(userValidator.getUsersValidation), userController.getUsers)
  .patch(authorize(), validate(userValidator.updateUserValidation), userController.updateUser);

router.get('/me', authorize(), userController.getMe);

export default router;
