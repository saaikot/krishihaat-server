import * as s from './payment.service.js';
import Payment from './payment.model.js';
import { env } from '../../config/env.js';
export const success = async (req, res) => {
  const o = await s.success(req.body);
  res.redirect(303, `${env.CLIENT_URL}/payment/success?tranId=${o.tranId}${o.paymentStatus === 'refund_pending' ? '&soldOut=1' : ''}`);
};
export const reject = (page, status) => async (req, res) => {
  const o = await s.reject(req.body.tran_id, status);
  res.redirect(303, `${env.CLIENT_URL}/payment/${page}?batchId=${o?.batchId ?? ''}`);
};
export const mine = async (req, res) => res.json(await Payment.find({ buyerEmail: req.user.email }).sort('-createdAt'));
