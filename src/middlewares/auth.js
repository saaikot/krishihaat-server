import { createRemoteJWKSet, jwtVerify } from 'jose';
import mongoose from 'mongoose';
import { env, fail } from '../config/env.js';
let jwks;
export async function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) fail(401, 'Unauthorized');
  jwks ??= createRemoteJWKSet(new URL('/api/auth/jwks', env.CLIENT_URL));
  const { payload } = await jwtVerify(token, jwks).catch(() => fail(401, 'Unauthorized'));
  req.user = { email: payload.email };
  next();
}
const role = (name) => async (req, res, next) => {
  const user = await mongoose.connection.collection('user').findOne({ email: req.user.email });
  if (user?.role !== name) fail(403, 'Forbidden');
  req.user = user;
  next();
};
export const verifyUser = role('user');
export const verifyOperator = role('operator');
export const verifyAdmin = role('admin');
export const verifiedOnly = (req, res, next) => req.user.isVerified ? next() : fail(403, 'Operator not verified');
