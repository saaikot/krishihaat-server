import { GoogleGenAI } from '@google/genai';
import Batch from '../batch/batch.model.js';
import { env } from '../../config/env.js';
export async function ask(question) {
  const data = await Batch.find({ status: 'open', availableKg: { $gt: 0 } })
    .select('title cropName district harvestDate pricePerKg availableKg minOrderKg').limit(30).lean();
  const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
  const res = await ai.models.generateContent({ model: env.GEMINI_MODEL,
    contents: `Open batches: ${JSON.stringify(data)}\nQuestion: ${String(question).slice(0, 500)}`,
    config: { systemInstruction: 'You are the KrishiHaat harvest assistant. Stay on farm produce. Recommend only listed batches.' } });
  return { answer: res.text };
}
