import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('MONGODB_URI is not defined in the environment variables.');
}

/**
 * Global cache to maintain a single database connection 
 * across development hot-reloads.
 */
interface GlobalMongoose {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongoose: GlobalMongoose | undefined;
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export async function connectToDatabase() {
    // Use a local reference to the cached object to help TypeScript narrow the type
    const currentCache = global.mongoose;
  
    if (currentCache?.conn) {
      return currentCache.conn;
    }
  
    if (!currentCache?.promise) {
      const opts = {
        bufferCommands: false,
        maxPoolSize: 10,
      };
  
      // Assigning the promise to the global cache
      global.mongoose!.promise = mongoose.connect(MONGODB_URI!, opts);
    }
  
    try {
      // Await the promise and store the connection
      const conn = await global.mongoose!.promise!;
      global.mongoose!.conn = conn;
      return conn;
    } catch (error) {
      global.mongoose!.promise = null;
      throw error;
    }
  }