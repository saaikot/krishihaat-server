import mongoose from 'mongoose';
import app from './app.js';
import { env } from './config/env.js';
await mongoose.connect(env.MONGODB_URI);
app.listen(env.PORT || 5000, () => console.log('KrishiHaat API running'));
