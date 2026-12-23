import * as s from './crop.service.js';
export const list = async (req, res) => res.json(await s.list());
export const create = async (req, res) => res.status(201).json(await s.create(req.body));
export const update = async (req, res) => res.json(await s.update(req.params.id, req.body));
export const remove = async (req, res) => res.json(await s.remove(req.params.id));
