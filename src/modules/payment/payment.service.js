import Payment from './payment.model.js';
import Order from '../order/order.model.js';
import Batch from '../batch/batch.model.js';
import { validate } from './payment.gateway.js';
import { fail } from '../../config/env.js';
const record = (o, extra) => Payment.create({ orderId: o._id, batchId: o.batchId, tranId: o.tranId,
  amount: o.totalAmount, buyerEmail: o.buyerEmail, operatorEmail: o.operatorEmail, cropName: o.cropName, ...extra });
export async function success({ val_id }) {
  const v = await validate(val_id);
  const order = await Order.findOne({ tranId: v.tran_id });
  if (!order || !['VALID', 'VALIDATED'].includes(v.status) || v.currency_type !== 'BDT'
    || Number(v.currency_amount) !== order.totalAmount) fail(400, 'Payment validation failed');
  // claim the order first, so a repeated callback cannot deduct stock twice
  const claimed = await Order.findOneAndUpdate({ _id: order._id, paymentStatus: 'unpaid' }, { paymentStatus: 'paid' });
  if (!claimed) return order;
  const batch = await Batch.findOneAndUpdate(
    { _id: order.batchId, status: 'open', availableKg: { $gte: order.quantityKg } },
    { $inc: { availableKg: -order.quantityKg } });
  const result = batch ? { status: 'confirmed', paymentStatus: 'paid' } : { status: 'cancelled', paymentStatus: 'refund_pending' };
  await record(order, { status: 'VALID', valId: val_id, cardType: v.card_type });
  return Order.findByIdAndUpdate(order._id, result, { new: true });
}
export async function reject(tranId, status) {
  const order = await Order.findOneAndUpdate({ tranId: String(tranId), status: 'pending' }, { status: 'failed' });
  if (order) await record(order, { status });
  return order;
}
