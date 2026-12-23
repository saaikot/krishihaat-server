import mongoose from 'mongoose';
import Crop from './crop.model.js';
import { fail } from '../../config/env.js';
export const list = () => Crop.find().sort('name');
export const create = (data) => Crop.create(data);
export const update = (id, data) => Crop.findByIdAndUpdate(id, data, { new: true, runValidators: true });
export async function remove(id) {
  if (await mongoose.model('Batch').exists({ cropId: id })) fail(409, 'Crop is used by a batch. Deactivate it instead.');
  return Crop.findByIdAndDelete(id);
}
