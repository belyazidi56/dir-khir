import { getRecentBesoins } from "@/lib/besoins";

/** GET /api/besoins/recents — les 6 derniers besoins ouverts (accueil). */
export async function GET() {
  try {
    return Response.json(await getRecentBesoins(6));
  } catch (error) {
    console.error("GET /api/besoins/recents", error);
    return Response.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
