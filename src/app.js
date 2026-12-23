import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import crop from './modules/crop/crop.route.js';
import batch from './modules/batch/batch.route.js';
import order from './modules/order/order.route.js';
import payment from './modules/payment/payment.route.js';
import ai from './modules/ai/ai.route.js';
import admin from './modules/user/admin.route.js';
import operator from './modules/stats/operator.route.js';
const app = express();
// payment callbacks come from the gateway origin, so they skip the CORS allow-list
app.use('/api/payment', express.urlencoded({ extended: false }), (req, res, next) => { req.body ??= {}; next(); });
app.use(['/api/crops', '/api/batches', '/api/orders', '/api/ai', '/api/payment/my', '/api/payments', '/api/admin', '/api/operator'], cors({ origin: env.CLIENT_URL }));
app.use(express.json());
Object.entries({ crops: crop, batches: batch, orders: order, payment, payments: payment, ai, admin, operator }).forEach(([k, v]) => app.use(`/api/${k}`, v));
app.use((err, req, res, next) => {
  const status = err.status || (['ValidationError', 'CastError'].includes(err.name) ? 400 : 500);
  res.status(status).json({ message: status === 500 ? 'Something went wrong' : err.message });
});
export default app;
