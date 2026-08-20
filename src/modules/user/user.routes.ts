import { mockController } from '../../helpers/controller.ts';
import { createExpressRouter } from '../../helpers/route.ts';

const router = createExpressRouter();

router.get('/', mockController);

export default router;
