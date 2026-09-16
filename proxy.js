import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

/*
 * Next.js 16 : `proxy.js` remplace `middleware.js`.
 * Niveau 1 de protection : vérifie l'EXISTENCE du cookie de session
 * (pas sa validité) et redirige vers /connexion sinon.
 * Niveau 2 : chaque page protégée valide la session avec auth.api.getSession().
 */
export function proxy(request) {
  const sessionCookie = getSessionCookie(request);

  if (!sessionCookie) {
    const url = new URL("/connexion", request.url);
    url.searchParams.set("redirect", request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/profil",
    "/besoins-enregistres",
    "/besoins/creer",
    "/besoins/:id/modifier",
  ],
};
