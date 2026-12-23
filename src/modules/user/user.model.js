import mongoose, { Schema } from 'mongoose';
// BetterAuth owns this collection
export default mongoose.model('User', new Schema({
  name: String, email: String, image: String, role: String, phone: String,
  district: String, address: String, farmName: String, isVerified: Boolean, createdAt: Date,
}, { collection: 'user' }));
