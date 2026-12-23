import { Router } from 'express';
import * as c from './batch.controller.js';
import { verifyToken, verifyOperator, verifiedOnly } from '../../middlewares/auth.js';
const r = Router(), op = [verifyToken, verifyOperator];
r.get('/', c.list);
r.get('/:id', c.get);
r.post('/', op, verifiedOnly, c.create);
r.patch('/:id/status', op, verifiedOnly, c.status);
export default r;
