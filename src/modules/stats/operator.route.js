import { Router } from 'express';
import { operatorStats } from './stats.service.js';
import { verifyToken, verifyOperator } from '../../middlewares/auth.js';
export default Router().get('/stats', verifyToken, verifyOperator, async (req, res) => res.json(await operatorStats(req.user.email)));
