import { Router } from 'express';
import * as c from './crop.controller.js';
import { verifyToken, verifyAdmin } from '../../middlewares/auth.js';
const r = Router(), admin = [verifyToken, verifyAdmin];
r.get('/', c.list);
r.post('/', admin, c.create);
r.patch('/:id', admin, c.update);
r.delete('/:id', admin, c.remove);
export default r;
