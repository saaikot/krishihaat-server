import { Schema, model } from 'mongoose';
export default model('Crop', new Schema({
  name: { type: String, required: true, unique: true },
  category: { type: String, required: true, enum: ['Fruit','Vegetable','Rice & Grain','Fish','Honey & Dairy','Spice'] },
  image: String, season: String, description: String,
  isActive: { type: Boolean, default: true },
}, { timestamps: true }));
