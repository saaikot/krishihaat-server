import { Schema, model } from 'mongoose';
export default model('Payment', new Schema({
  orderId: Schema.Types.ObjectId, batchId: Schema.Types.ObjectId,
  tranId: String, valId: String, amount: Number, currency: { type: String, default: 'BDT' },
  status: { type: String, enum: ['VALID','FAILED','CANCELLED'] },
  cardType: String, buyerEmail: String, operatorEmail: String, cropName: String,
}, { timestamps: true }));
