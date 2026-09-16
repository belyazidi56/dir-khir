/*
 * Seed de développement.
 *   1. Démarrer le serveur : npm run dev
 *   2. node --env-file=.env.local scripts/seed.mjs
 *
 * Crée les utilisateurs mock via l'API Better Auth du serveur en cours
 * (mot de passe : motdepasse123), puis insère les besoins mock.
 * Idempotent : réutilise les utilisateurs existants, remplace les besoins.
 */
import mongoose from "mongoose";
import dbConnect from "../lib/db.js";
import Besoin from "../models/Besoin.js";
import User from "../models/User.js";
import { users, besoins } from "../lib/mock-data.js";

const PASSWORD = "motdepasse123";
const BASE = process.env.NEXT_PUBLIC_URL ?? "http://localhost:3000";

await dbConnect();

// 1. Utilisateurs (via HTTP → Better Auth gère le hash et les collections user/account)
const idMap = {}; // "u1" → ObjectId
for (const u of users) {
  let doc = await User.findOne({ email: u.email }).lean();
  if (!doc) {
    const res = await fetch(`${BASE}/api/auth/sign-up/email`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: BASE }, // Origin requis par la protection CSRF de Better Auth
      body: JSON.stringify({ name: u.nom, email: u.email, password: PASSWORD }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok || !body.user?.id) {
      console.error(`✗ ${u.email} : ${res.status} ${JSON.stringify(body).slice(0, 300)}`);
      process.exit(1);
    }
    doc = { _id: new mongoose.Types.ObjectId(body.user.id) };
    console.log(`+ user ${u.email} (${body.user.id})`);
  } else {
    console.log(`= user ${u.email} (existant)`);
  }
  idMap[u._id] = doc._id;
}

// 2. Besoins (insertion brute pour conserver les createdAt du mock)
await Besoin.deleteMany({});
const docs = besoins.map((b) => ({
  titre: b.titre,
  description: b.description,
  categorie: b.categorie,
  ville: b.ville,
  status: b.status,
  urgent: b.urgent,
  createdBy: idMap[b.createdBy],
  participants: b.participants.map((p) => idMap[p]),
  savedBy: b.savedBy.map((s) => idMap[s]),
  createdAt: new Date(b.createdAt),
  updatedAt: new Date(b.createdAt),
}));
await Besoin.collection.insertMany(docs);
console.log(`+ ${docs.length} besoins`);

await mongoose.disconnect();
console.log(`Seed terminé. Connexion : n'importe quel email mock / ${PASSWORD}`);
