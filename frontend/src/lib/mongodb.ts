import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is not configured");
}

type MongooseCache = {
  connection: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

// Cached on globalThis (not a module-level variable) so Next.js dev-mode hot
// reload — which re-evaluates this module on every edit — reuses the same
// connection/in-flight promise instead of opening a new one per request.
const globalForMongoose = globalThis as typeof globalThis & {
  mongooseCache?: MongooseCache;
};

const cache = globalForMongoose.mongooseCache ?? {
  connection: null,
  promise: null,
};

globalForMongoose.mongooseCache = cache;

export async function connectDatabase() {
  if (cache.connection) return cache.connection;

  // Guarded by the throw above — MONGODB_URI is defined for the lifetime of
  // this module, TS just can't see that across the closure boundary.
  cache.promise ??= mongoose.connect(MONGODB_URI!);
  cache.connection = await cache.promise;
  return cache.connection;
}
