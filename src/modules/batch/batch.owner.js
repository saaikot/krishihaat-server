import Batch from './batch.model.js';
import Order from '../order/order.model.js';
import { fail } from '../../config/env.js';
const own = async (id, email) => (await Batch.findOne({ _id: id, operatorEmail: email })) || fail(404, 'Batch not found');
export const mine = async (req, res) => res.json(await Batch.find({ operatorEmail: req.user.email }).sort('-createdAt'));
export async function orders(req, res) {
  const batch = await own(req.params.id, req.user.email);
  res.json({ batch, orders: await Order.find({ batchId: batch._id }).sort('-createdAt') });
}
export async function update(req, res) {
  const batch = await own(req.params.id, req.user.email);
  const keys = ['title','description','image','district','harvestDate','totalKg','pricePerKg','minOrderKg','deliveryCharge'];
  const data = Object.fromEntries(keys.filter((k) => req.body[k] !== undefined).map((k) => [k, req.body[k]]));
  if (data.harvestDate && !(new Date(data.harvestDate) > new Date())) fail(400, 'Harvest date must be in the future');
  const sold = batch.totalKg - batch.availableKg;
  if (data.totalKg !== undefined) {
    if (Number(data.totalKg) < sold) fail(400, `Total kg cannot be below ${sold} already sold`);
    data.availableKg = Number(data.totalKg) - sold;
  }
  // matching the old availableKg stops an edit from overwriting a payment made meanwhile
  const updated = await Batch.findOneAndUpdate({ _id: batch._id, status: 'open', availableKg: batch.availableKg },
    data, { new: true, runValidators: true });
  res.json(updated || fail(409, 'Batch is not open or has changed. Try again.'));
}
export async function remove(req, res) {
  const batch = await own(req.params.id, req.user.email);
  if (await Order.exists({ batchId: batch._id, status: { $in: ['confirmed','dispatched','delivered'] } }))
    fail(409, 'Batch has confirmed orders');
  await batch.deleteOne();
  res.json({ deleted: true });
}
