import mongoose from 'mongoose';
import { env } from './env.js';

let isConnected = false;

export const connectDatabase = async (): Promise<boolean> => {
  if (!env.mongodbUri || env.mongodbUri.includes('<username>')) {
    console.warn(
      '[Database] MONGODB_URI is not configured with real credentials. Running in degraded mode (database endpoints will return 503 until MONGODB_URI is set).'
    );
    isConnected = false;
    return false;
  }

  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(env.mongodbUri, {
      serverSelectionTimeoutMS: 8000,
    });
    isConnected = true;
    console.log(`[Database] Connected to MongoDB (${mongoose.connection.name})`);
    return true;
  } catch (error) {
    isConnected = false;
    console.error('[Database] MongoDB connection failed:', (error as Error).message);
    return false;
  }
};

export const getDatabaseStatus = (): 'connected' | 'disconnected' => {
  return isConnected && mongoose.connection.readyState === 1
    ? 'connected'
    : 'disconnected';
};

export const disconnectDatabase = async (): Promise<void> => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    isConnected = false;
  }
};
