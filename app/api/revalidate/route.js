import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

/*
 * Déclenche la régénération ISR d'un chemin à la demande.
 * Appelé par le widget dev <IsrWidget />.
 */
export async function POST(request) {
  const { path } = await request.json().catch(() => ({}));

  if (!path || typeof path !== "string") {
    return NextResponse.json(
      { revalidated: false, error: "path manquant" },
      { status: 400 },
    );
  }

  revalidatePath(path);
  return NextResponse.json({
    revalidated: true,
    path,
    at: new Date().toISOString(),
  });
}
