import { getBesoinById, isValidId } from "@/lib/besoins";

/** GET /api/besoins/:id — détail d'un besoin. */
export async function GET(request, { params }) {
  const { id } = await params;

  if (!isValidId(id)) {
    return Response.json({ error: "Identifiant invalide" }, { status: 400 });
  }

  try {
    const besoin = await getBesoinById(id);
    if (!besoin) {
      return Response.json({ error: "Besoin introuvable" }, { status: 404 });
    }
    return Response.json(besoin);
  } catch (error) {
    console.error("GET /api/besoins/[id]", error);
    return Response.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
