import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    "Please define the MONGODB_URI environment variable inside .env.local"
  );
}

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var myMongoose: MongooseCache | undefined;
}

let cached = global.myMongoose;

if (!cached) {
  cached = global.myMongoose = { conn: null, promise: null };
}

async function connectDB() {
  // 1. Si ya existe una conexión guardada en cache, la devuelve inmediatamente
  if (cached!.conn) {
    return cached!.conn;
  }

  // 2. Si no hay una promesa de conexión pendiente, la crea
  if (!cached!.promise) {
    const opts = { bufferCommands: false };

    cached!.promise = mongoose
      .connect(MONGODB_URI!, opts)
      .then(async (mongoose) => {
        await import("./models");
        console.log("Models registered:", Object.keys(mongoose.models));
        return mongoose;
      });
  }

  // 3. Espera a que la promesa termine, y guarda la conexión en cache
  try {
    cached!.conn = await cached!.promise;
  } catch (e) {
    cached!.promise = null;
    throw e;
  }

  // 4. Devuelve la conexión lista
  return cached!.conn;
}

export { connectDB as connectToDatabase };
export default connectDB;
