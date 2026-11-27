import mongoose from 'mongoose';

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.log('[Database] No MONGODB_URI provided. Running in memory / local-fallback mode.');
    return false;
  }
  try {
    await mongoose.connect(uri);
    console.log('[Database] Connected to MongoDB Cloud successfully.');
    return true;
  } catch (error) {
    console.warn('[Database] Cloud MongoDB connection warning:', (error as Error).message);
    console.log('[Database] Continuing with in-memory project storage fallback.');
    return false;
  }
}
