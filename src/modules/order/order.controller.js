import * as s from './order.service.js';
export const create = async (req, res) => res.status(201).json(await s.create(req.body, req.user));
export const mine = async (req, res) => res.json(await s.mine(req.user.email));
