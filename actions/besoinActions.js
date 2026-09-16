"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import dbConnect from "@/lib/db";
import Besoin from "@/models/Besoin";
import { getSession } from "@/lib/session";
import { CATEGORIES } from "@/lib/categories";

/*
 * Server Actions "besoins" — mutations appelées directement depuis l'UI.
 * Règles appliquées dans chaque action sensible :
 *  1. session vérifiée en premier (sinon { error })
 *  2. données validées côté serveur (le HTML ne suffit jamais)
 *  3. propriété vérifiée depuis la BDD (jamais depuis le client)
 *  4. cache ISR invalidé via revalidatePath après chaque mutation
 */

function validerChamps({ titre, description, categorie, ville }) {
  if (!titre || titre.length < 3)
    return "Le titre doit contenir au moins 3 caractères";
  if (!description || description.length < 10)
    return "La description doit contenir au moins 10 caractères";
  if (!CATEGORIES.some((c) => c.slug === categorie))
    return "Catégorie invalide";
  if (!ville) return "La ville est requise";
  return null;
}

function lireChamps(formData) {
  return {
    titre: formData.get("titre")?.toString().trim(),
    description: formData.get("description")?.toString().trim(),
    categorie: formData.get("categorie")?.toString(),
    ville: formData.get("ville")?.toString().trim(),
    urgent: formData.get("urgent") === "on",
  };
}

/* createdBy est relu depuis la BDD et comparé à la session — jamais depuis le client. */
async function verifierProprietaire(id, userId) {
  await dbConnect();
  const besoin = await Besoin.findById(id);
  if (!besoin) return { besoin: null, erreur: "Besoin introuvable" };
  if (besoin.createdBy.toString() !== userId)
    return { besoin: null, erreur: "Action non autorisée" };
  return { besoin, erreur: null };
}

/* ---------- Création ---------- */

export async function createBesoin(prevState, formData) {
  const session = await getSession();
  if (!session) return { error: "Vous devez être connecté pour créer un besoin" };

  const champs = lireChamps(formData);
  const erreurValidation = validerChamps(champs);
  if (erreurValidation) return { error: erreurValidation };

  try {
    await dbConnect();
    await Besoin.create({ ...champs, createdBy: session.user.id });
  } catch {
    return { error: "Erreur lors de la création du besoin" };
  }

  // redirect() lève une exception interne : toujours hors du try/catch
  revalidatePath("/");
  revalidatePath("/besoins");
  redirect("/besoins");
}

/* ---------- Modification (propriétaire uniquement) ---------- */

export async function updateBesoin(prevState, formData) {
  const session = await getSession();
  if (!session) return { error: "Vous devez être connecté pour modifier un besoin" };

  const id = formData.get("id")?.toString();
  const champs = lireChamps(formData);
  const erreurValidation = validerChamps(champs);
  if (erreurValidation) return { error: erreurValidation };

  const { besoin, erreur } = await verifierProprietaire(id, session.user.id);
  if (erreur) return { error: erreur };
  if (besoin.status === "termine")
    return { error: "Ce besoin est terminé : il n'est plus modifiable" };

  try {
    await Besoin.findByIdAndUpdate(id, champs);
  } catch {
    return { error: "Erreur lors de la modification du besoin" };
  }

  revalidatePath("/");
  revalidatePath("/besoins");
  revalidatePath(`/besoins/${id}`);
  redirect(`/besoins/${id}`);
}

/* ---------- Suppression (propriétaire uniquement) ---------- */

export async function deleteBesoin(prevState, formData) {
  const session = await getSession();
  if (!session) return { error: "Vous devez être connecté pour supprimer un besoin" };

  const id = formData.get("id")?.toString();

  const { erreur } = await verifierProprietaire(id, session.user.id);
  if (erreur) return { error: erreur };

  try {
    await Besoin.findByIdAndDelete(id);
  } catch {
    return { error: "Erreur lors de la suppression du besoin" };
  }

  revalidatePath("/");
  revalidatePath("/besoins");
  revalidatePath("/profil");
  redirect("/besoins");
}

/* ---------- Marquer comme terminé (propriétaire uniquement) ---------- */

export async function markAsDone(prevState, formData) {
  const session = await getSession();
  if (!session) return { error: "Vous devez être connecté" };

  const id = formData.get("id")?.toString();

  const { besoin, erreur } = await verifierProprietaire(id, session.user.id);
  if (erreur) return { error: erreur };
  if (besoin.status === "termine")
    return { error: "Ce besoin est déjà marqué comme terminé" };

  try {
    await Besoin.findByIdAndUpdate(id, { status: "termine" });
  } catch {
    return { error: "Erreur lors de la mise à jour" };
  }

  revalidatePath("/");
  revalidatePath("/besoins");
  revalidatePath(`/besoins/${id}`);
  revalidatePath("/profil");
  return { success: true };
}

/* ---------- Participer / se retirer ---------- */

export async function toggleParticipation(prevState, formData) {
  const session = await getSession();
  if (!session) return { error: "Connectez-vous pour participer" };

  const id = formData.get("id")?.toString();
  const userId = session.user.id;

  try {
    await dbConnect();
    const besoin = await Besoin.findById(id);
    if (!besoin) return { error: "Besoin introuvable" };
    if (besoin.status === "termine")
      return { error: "Ce besoin est terminé, les participations sont closes" };
    if (besoin.createdBy.toString() === userId)
      return { error: "Vous ne pouvez pas participer à votre propre besoin" };

    const dejaParticipant = besoin.participants
      .map((p) => p.toString())
      .includes(userId);

    // $push / $pull : atomique, pas de race condition en cas de clics simultanés
    await Besoin.findByIdAndUpdate(
      id,
      dejaParticipant
        ? { $pull: { participants: userId } }
        : { $push: { participants: userId } },
    );
  } catch {
    return { error: "Erreur serveur" };
  }

  revalidatePath(`/besoins/${id}`);
  revalidatePath("/profil");
  revalidatePath("/");
  revalidatePath("/besoins");
  return { success: true };
}

/* ---------- Enregistrer / retirer des favoris ---------- */

export async function toggleSave(prevState, formData) {
  const session = await getSession();
  if (!session) return { error: "Connectez-vous pour enregistrer ce besoin" };

  const id = formData.get("id")?.toString();
  const userId = session.user.id;

  try {
    await dbConnect();
    const besoin = await Besoin.findById(id);
    if (!besoin) return { error: "Besoin introuvable" };

    const dejaEnregistre = (besoin.savedBy ?? [])
      .map((s) => s.toString())
      .includes(userId);

    await Besoin.findByIdAndUpdate(
      id,
      dejaEnregistre
        ? { $pull: { savedBy: userId } }
        : { $push: { savedBy: userId } },
    );
  } catch {
    return { error: "Erreur serveur" };
  }

  revalidatePath(`/besoins/${id}`);
  revalidatePath("/besoins-enregistres");
  return { success: true };
}
