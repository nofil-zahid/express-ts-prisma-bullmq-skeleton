import { createExpressRouter } from '../../helpers/route.ts';

const router = createExpressRouter();

router.get('/register', (req, res) => {
  res.send('yes');
});

export default router;
