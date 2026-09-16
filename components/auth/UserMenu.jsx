"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/Button";

/**
 * Client Component (CSR) : lit la session via useSession().
 * Choix volontaire : la Navbar est dans le layout (public) ; lire la session
 * côté serveur (headers()) forcerait toutes les pages publiques en SSR et
 * casserait l'ISR/SSG de /, /besoins, /contact…
 */
export function UserMenu() {
  const { data: session, isPending } = authClient.useSession();

  const cta = (
    <Button href="/besoins/creer" size="sm" className="ml-1 whitespace-nowrap">
      <span className="sm:hidden">Publier</span>
      <span className="hidden sm:inline">Exprimer un besoin</span>
    </Button>
  );

  // Pendant le chargement : on réserve l'espace, sans lien "Connexion" qui clignoterait
  if (isPending) {
    return (
      <>
        <span className="hidden h-9 w-24 animate-pulse rounded-full bg-plaster-deep sm:block" aria-hidden />
        {cta}
      </>
    );
  }

  if (!session) {
    return (
      <>
        <Link
          href="/connexion"
          className="hidden rounded-full px-3 py-2 text-[15px] font-medium whitespace-nowrap text-ink-soft hover:bg-plaster-deep hover:text-ink sm:inline-flex"
        >
          Connexion
        </Link>
        {cta}
      </>
    );
  }

  const prenom = session.user.name?.split(" ")[0] || "Profil";

  return (
    <>
      <Link
        href="/profil"
        className="hidden items-center gap-2 rounded-full py-1 pl-1 pr-3 text-[15px] font-medium whitespace-nowrap text-ink hover:bg-plaster-deep sm:inline-flex"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-zellige-soft text-xs font-semibold text-zellige-deep">
          {prenom[0].toUpperCase()}
        </span>
        {prenom}
      </Link>
      {cta}
    </>
  );
}
