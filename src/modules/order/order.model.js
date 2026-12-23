import { Schema, model } from 'mongoose';
export default model('Order', new Schema({
  batchId: { type: Schema.Types.ObjectId, ref: 'Batch' },
  batchTitle: String, cropName: String, image: String, harvestDate: Date, operatorEmail: String, farmName: String,
  buyerName: String, buyerEmail: String,
  buyerPhone: { type: String, required: true }, deliveryAddress: { type: String, required: true },
  deliveryDistrict: { type: String, required: true },
  quantityKg: Number, pricePerKg: Number, deliveryCharge: Number, totalAmount: Number,
  status: { type: String, enum: ['pending','confirmed','dispatched','delivered','failed','cancelled'], default: 'pending' },
  paymentStatus: { type: String, enum: ['unpaid','paid','refund_pending'], default: 'unpaid' },
  tranId: { type: String, unique: true },
}, { timestamps: true }));
