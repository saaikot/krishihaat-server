import User from './user.model.js';
import { fail } from '../../config/env.js';
export const list = (role) => User.find(role ? { role: String(role) } : {}).sort('-createdAt');
export const verify = async (id, isVerified) => (await User.findOneAndUpdate(
  { _id: id, role: 'operator' }, { isVerified: isVerified === true }, { new: true })) || fail(404, 'Operator not found');
