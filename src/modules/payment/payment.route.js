import { Router } from 'express';
import * as c from './payment.controller.js';
import { verifyToken, verifyUser } from '../../middlewares/auth.js';
const r = Router();
r.post('/success', c.success);
r.post('/fail', c.reject('fail', 'FAILED'));
r.post('/cancel', c.reject('cancel', 'CANCELLED'));
r.get('/my', verifyToken, verifyUser, c.mine);
export default r;
