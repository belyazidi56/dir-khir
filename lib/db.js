import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    "La variable MONGODB_URI est manquante dans .env.local (voir .env.example)",
  );
}

/*
 * Pattern singleton : une seule connexion, partagée par tous les appels.
 * - readyState 1 = connecté → on réutilise.
 * - readyState 2 = en cours de connexion → on ATTEND la même promesse
 *   (sinon deux requêtes lancées en parallèle, ex. Promise.all sur l'accueil,
 *   partent avant l'ouverture du socket → "buffering timed out").
 * - la promesse est mémorisée sur globalThis pour survivre au hot reload.
 */
const cached = globalThis._mongoose ?? (globalThis._mongoose = { promise: null });

export default async function dbConnect() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, { serverSelectionTimeoutMS: 8000 })
      .catch((err) => {
        cached.promise = null; // permettre une nouvelle tentative
        throw err;
      });
  }
  await cached.promise;
  return mongoose.connection;
}
