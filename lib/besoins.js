import mongoose from "mongoose";
import dbConnect from "./db";
import Besoin from "@/models/Besoin";
import "@/models/User"; // enregistre le modèle pour populate()

/**
 * Couche d'accès aux données "besoins".
 * Utilisée à la fois par les Route Handlers (app/api) et par les
 * Server Components (pages) — un seul endroit pour les requêtes Mongoose.
 *
 * Toutes les fonctions renvoient des objets JS simples (ids en string,
 * dates en ISO) : sérialisables vers les Client Components.
 */

export function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

function serializeUser(u) {
  if (!u) return null;
  if (typeof u === "object" && u._id) {
    return { _id: u._id.toString(), nom: u.name ?? "", email: u.email ?? "" };
  }
  return { _id: u.toString(), nom: "", email: "" };
}

export function serializeBesoin(doc) {
  return {
    _id: doc._id.toString(),
    titre: doc.titre,
    description: doc.description,
    categorie: doc.categorie,
    ville: doc.ville,
    status: doc.status,
    urgent: Boolean(doc.urgent),
    createdBy: serializeUser(doc.createdBy),
    participants: (doc.participants ?? []).map(serializeUser),
    savedBy: (doc.savedBy ?? []).map((s) => (s?._id ?? s).toString()),
    createdAt: doc.createdAt?.toISOString?.() ?? doc.createdAt,
    updatedAt: doc.updatedAt?.toISOString?.() ?? doc.updatedAt,
  };
}

/** Liste des besoins, filtrable. Par défaut : tous statuts, plus récents d'abord. */
export async function getBesoins({ categorie, ville, status } = {}) {
  await dbConnect();
  const filtre = {};
  if (categorie) filtre.categorie = categorie;
  if (ville) filtre.ville = new RegExp(`^${escapeRegex(ville)}$`, "i");
  if (status) filtre.status = status;

  const docs = await Besoin.find(filtre)
    .populate("createdBy", "name")
    .sort({ createdAt: -1 })
    .lean();
  return docs.map(serializeBesoin);
}

/** Les N besoins ouverts les plus récents (page d'accueil). */
export async function getRecentBesoins(limit = 6) {
  await dbConnect();
  const docs = await Besoin.find({ status: "ouvert" })
    .populate("createdBy", "name")
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();
  return docs.map(serializeBesoin);
}

/** Un besoin par id, avec auteur et participants. null si introuvable. */
export async function getBesoinById(id) {
  if (!isValidId(id)) return null;
  await dbConnect();
  const doc = await Besoin.findById(id)
    .populate("createdBy", "name email")
    .populate("participants", "name")
    .lean();
  return doc ? serializeBesoin(doc) : null;
}

/** Chiffres de l'accueil. */
export async function getStats() {
  await dbConnect();
  const [total, termines, villes, participations] = await Promise.all([
    Besoin.countDocuments(),
    Besoin.countDocuments({ status: "termine" }),
    Besoin.distinct("ville"),
    Besoin.aggregate([
      { $project: { n: { $size: { $ifNull: ["$participants", []] } } } },
      { $group: { _id: null, total: { $sum: "$n" } } },
    ]),
  ]);
  return {
    besoins: total,
    termines,
    villes: villes.length,
    participations: participations[0]?.total ?? 0,
  };
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
