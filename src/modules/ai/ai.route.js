import { Router } from 'express';
import { chat } from './ai.controller.js';
import { verifyToken, verifyUser } from '../../middlewares/auth.js';
export default Router().post('/chat', verifyToken, verifyUser, chat);
