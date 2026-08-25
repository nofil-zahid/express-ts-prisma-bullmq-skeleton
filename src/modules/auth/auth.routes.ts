import { createExpressRouter } from '../../helpers/route.ts';

const router = createExpressRouter();

router.get('/register', (_req, res) => {
  res.send('yes');
});

export default router;
