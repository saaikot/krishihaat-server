import { randomUUID } from 'node:crypto';
import Order from './order.model.js';
import Batch from '../batch/batch.model.js';
import { init } from '../payment/payment.gateway.js';
import { fail } from '../../config/env.js';
export async function create(b, user) {
  const batch = await Batch.findOne({ _id: b.batchId, status: 'open', harvestDate: { $gt: new Date() } });
  if (!batch) fail(400, 'Batch is closed for orders');
  const kg = Number(b.quantityKg);
  if (!Number.isInteger(kg) || kg < batch.minOrderKg || kg > batch.availableKg) fail(400, 'Invalid quantity');
  const { title: batchTitle, cropName, image, harvestDate, operatorEmail, farmName, pricePerKg, deliveryCharge } = batch;
  const order = await Order.create({
    batchId: batch._id, batchTitle, cropName, image, harvestDate, operatorEmail, farmName, pricePerKg, deliveryCharge,
    buyerName: user.name, buyerEmail: user.email, buyerPhone: b.buyerPhone,
    deliveryAddress: b.deliveryAddress, deliveryDistrict: b.deliveryDistrict,
    quantityKg: kg, totalAmount: kg * pricePerKg + deliveryCharge, tranId: randomUUID().replaceAll('-', '').slice(0, 30),
  });
  return { url: await init(order) };
}
export const mine = (email) => Order.find({ buyerEmail: email }).sort('-createdAt');
