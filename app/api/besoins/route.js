import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import dbConnect from "@/lib/db";
import Besoin from "@/models/Besoin";
import { getBesoins, serializeBesoin } from "@/lib/besoins";
import { CATEGORIES } from "@/lib/categories";

/** GET /api/besoins?categorie=don&ville=Rabat&status=ouvert */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const besoins = await getBesoins({
      categorie: searchParams.get("categorie") ?? undefined,
      ville: searchParams.get("ville") ?? undefined,
      status: searchParams.get("status") ?? undefined,
    });
    return Response.json(besoins);
  } catch (error) {
    console.error("GET /api/besoins", error);
    return Response.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

/** POST /api/besoins — création (authentification requise). */
export async function POST(request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return Response.json({ error: "Authentification requise" }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Corps JSON invalide" }, { status: 400 });
  }

  const titre = body.titre?.trim();
  const description = body.description?.trim();
  const ville = body.ville?.trim();
  const { categorie } = body;

  if (!titre || titre.length < 3)
    return Response.json({ error: "Le titre doit contenir au moins 3 caractères" }, { status: 400 });
  if (!description || description.length < 10)
    return Response.json({ error: "La description est trop courte" }, { status: 400 });
  if (!CATEGORIES.some((c) => c.slug === categorie))
    return Response.json({ error: "Catégorie invalide" }, { status: 400 });
  if (!ville) return Response.json({ error: "La ville est requise" }, { status: 400 });

  try {
    await dbConnect();
    const besoin = await Besoin.create({
      titre,
      description,
      categorie,
      ville,
      urgent: Boolean(body.urgent),
      createdBy: session.user.id,
    });

    // Les pages ISR (/ et /besoins) doivent montrer le nouveau besoin sans attendre le délai
    revalidatePath("/");
    revalidatePath("/besoins");

    return Response.json(serializeBesoin(besoin.toObject()), { status: 201 });
  } catch (error) {
    console.error("POST /api/besoins", error);
    return Response.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
