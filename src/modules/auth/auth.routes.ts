import { createExpressRouter } from '../../helpers/route';

const router = createExpressRouter();

router.get('/register', (req, res) => {
  res.send('yes');
});

export default router;
