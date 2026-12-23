import * as s from './user.service.js';
export const list = async (req, res) => res.json(await s.list(req.query.role));
export const verify = async (req, res) => res.json(await s.verify(req.params.id, req.body?.isVerified));
