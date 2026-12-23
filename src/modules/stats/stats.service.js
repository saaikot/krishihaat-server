import User from '../user/user.model.js';
import Batch from '../batch/batch.model.js';
import Payment from '../payment/payment.model.js';
const sum = (field) => ({ $group: { _id: null, total: { $sum: field } } });
export async function operatorStats(email) {
  const [[b], [p]] = await Promise.all([
    Batch.aggregate([{ $match: { operatorEmail: email } }, { $group: { _id: null, totalBatches: { $sum: 1 },
      openBatches: { $sum: { $cond: [{ $eq: ['$status', 'open'] }, 1, 0] } },
      kgSold: { $sum: { $subtract: ['$totalKg', '$availableKg'] } } } }]),
    Payment.aggregate([{ $match: { operatorEmail: email, status: 'VALID' } }, sum('$amount')]),
  ]);
  return { totalBatches: b?.totalBatches ?? 0, openBatches: b?.openBatches ?? 0, kgSold: b?.kgSold ?? 0, revenue: p?.total ?? 0 };
}
export async function adminStats() {
  const [totalUsers, totalOperators, pendingOperators, totalBatches, [p], byCrop] = await Promise.all([
    User.countDocuments(), User.countDocuments({ role: 'operator' }),
    User.countDocuments({ role: 'operator', isVerified: { $ne: true } }), Batch.countDocuments(),
    Payment.aggregate([{ $match: { status: 'VALID' } }, sum('$amount')]),
    Payment.aggregate([{ $match: { status: 'VALID' } }, { $group: { _id: '$cropName', revenue: { $sum: '$amount' } } }]),
  ]);
  return { totalUsers, totalOperators, pendingOperators, totalBatches, revenue: p?.total ?? 0, byCrop };
}
