import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import { MongoClient } from "mongodb";

/*
 * Better Auth gère : hash du mot de passe, sessions en base (cookie HttpOnly),
 * collections `user`, `session`, `account` — créées automatiquement.
 * Même base que Mongoose (nom de base pris dans MONGODB_URI).
 */
if (!process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI manquante dans .env.local");
}

const client =
  globalThis._mongoClient ?? (globalThis._mongoClient = new MongoClient(process.env.MONGODB_URI));
const db = client.db();

export const auth = betterAuth({
  database: mongodbAdapter(db),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 jours
    updateAge: 60 * 60 * 24, // renouvelée si < 1 jour restant
  },

  plugins: [
    nextCookies(), // pose les cookies depuis les Server Actions / Route Handlers
  ],
});
