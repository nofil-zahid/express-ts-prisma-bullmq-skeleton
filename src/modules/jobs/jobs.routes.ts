import { Role } from '../../database/generated/prisma/enums.ts';
import { createExpressRouter } from '../../helpers/route.ts';
import { authenticate } from '../../middleware/authenticate.ts';
import { authorize } from '../../middleware/authorize.ts';
import * as jobsController from './jobs.controller.ts';

const router = createExpressRouter();

router.use(authenticate(), authorize(Role.ADMIN));

router.get('/status', jobsController.getStatus);

export default router;
