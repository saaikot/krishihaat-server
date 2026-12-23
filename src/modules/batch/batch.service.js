import Batch from './batch.model.js';
import Crop from '../crop/crop.model.js';
import { fail } from '../../config/env.js';
const sorts = { 'price-asc': { pricePerKg: 1 }, 'price-desc': { pricePerKg: -1 }, soonest: { harvestDate: 1 } };
export async function list(q) {
  const query = { status: 'open' };
  if (q.search) {
    const re = new RegExp(String(q.search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    query.$or = [{ title: re }, { cropName: re }];
  }
  if (q.category) query.category = String(q.category);
  if (q.district) query.district = String(q.district);
  if (q.available) query.availableKg = { $gt: 0 };
  const page = Math.max(1, Number(q.page) || 1), limit = Math.min(50, Number(q.limit) || 9);
  const [batches, total] = await Promise.all([
    Batch.find(query).sort({ ...(sorts[q.sort] || { createdAt: -1 }), _id: 1 }).skip((page - 1) * limit).limit(limit),
    Batch.countDocuments(query),
  ]);
  return { batches, total, page, totalPages: Math.ceil(total / limit) };
}
export const get = async (id) => (await Batch.findById(id)) || fail(404, 'Batch not found');
export async function create(b, user) {
  const crop = await Crop.findOne({ _id: b.cropId, isActive: true });
  if (!crop) fail(400, 'Choose an active crop');
  if (!(new Date(b.harvestDate) > new Date())) fail(400, 'Harvest date must be in the future');
  return Batch.create({ ...b, cropName: crop.name, category: crop.category, status: 'open', availableKg: b.totalKg,
    operatorName: user.name, operatorEmail: user.email, farmName: user.farmName });
}
