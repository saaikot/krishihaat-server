import * as s from './batch.service.js';
import { changeStatus } from './batch.status.js';
export const list = async (req, res) => res.json(await s.list(req.query));
export const get = async (req, res) => res.json(await s.get(req.params.id));
export const create = async (req, res) => res.status(201).json(await s.create(req.body, req.user));
export const status = async (req, res) => res.json(await changeStatus(req.params.id, req.body.status, req.user.email));
