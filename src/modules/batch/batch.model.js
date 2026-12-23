import { Schema, model } from 'mongoose';
const positive = { type: Number, required: true, min: 1 };
export default model('Batch', new Schema({
  cropId: { type: Schema.Types.ObjectId, ref: 'Crop', required: true },
  cropName: String, category: String,
  title: { type: String, required: true },
  description: String, image: String, district: { type: String, required: true },
  harvestDate: { type: Date, required: true },
  totalKg: positive, availableKg: { type: Number, min: 0 }, pricePerKg: positive,
  minOrderKg: positive, deliveryCharge: positive,
  status: { type: String, enum: ['open','dispatched','delivered','cancelled'], default: 'open' },
  operatorName: String, operatorEmail: String, farmName: String,
}, { timestamps: true }));
