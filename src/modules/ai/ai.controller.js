import { ask } from './ai.service.js';
export const chat = async (req, res) => res.json(await ask(req.body.question));
