import Batch from './batch.model.js';
import Order from '../order/order.model.js';
import { fail } from '../../config/env.js';
const rules = {
  dispatched: ['open', 'confirmed', { status: 'dispatched' }],
  delivered: ['dispatched', 'dispatched', { status: 'delivered' }],
  cancelled: ['open', 'confirmed', { status: 'cancelled', paymentStatus: 'refund_pending' }],
};
export async function changeStatus(id, status, email) {
  if (!Object.hasOwn(rules, status)) fail(400, 'Invalid status');
  const [from, orderFrom, change] = rules[status];
  const batch = await Batch.findOneAndUpdate({ _id: id, operatorEmail: email, status: from }, { status }, { new: true });
  if (!batch) fail(409, 'Status change not allowed');
  await Order.updateMany({ batchId: id, status: orderFrom }, change);
  return batch;
}
