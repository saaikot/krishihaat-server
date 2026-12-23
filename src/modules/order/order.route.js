import { Router } from 'express';
import * as c from './order.controller.js';
import { verifyToken, verifyUser } from '../../middlewares/auth.js';
const r = Router();
r.use(verifyToken, verifyUser);
r.post('/', c.create);
r.get('/my', c.mine);
export default r;
