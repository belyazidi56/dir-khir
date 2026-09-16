"use server";

import dbConnect from "@/lib/db";
import Message from "@/models/Message";

/*
 * Formulaire de contact — public, sans session.
 * Le message est stocké en collection `messages` (modèle Message).
 */
export async function sendContactMessage(prevState, formData) {
  const nom = formData.get("nom")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const message = formData.get("message")?.toString().trim();

  if (!nom || nom.length < 2) return { error: "Indiquez votre nom" };
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return { error: "L'adresse email est invalide" };
  if (!message || message.length < 10)
    return { error: "Votre message doit contenir au moins 10 caractères" };

  try {
    await dbConnect();
    await Message.create({ nom, email, message });
  } catch {
    return { error: "Erreur lors de l'envoi. Réessayez." };
  }

  return { success: true };
}
