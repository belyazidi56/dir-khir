import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { BoutonDeconnexion } from "@/components/auth/BoutonDeconnexion";

const liens = [
  { href: "/profil", label: "Mon profil" },
  { href: "/besoins-enregistres", label: "Besoins enregistrés" },
  { href: "/besoins/creer", label: "Exprimer un besoin" },
];

/* Bandeau de navigation de l'espace connecté. */
export function DashboardNav({ user }) {
  return (
    <div className="border-b border-line bg-plaster-deep/50">
      <Container className="flex flex-wrap items-center justify-between gap-3 py-3">
        <nav aria-label="Espace personnel" className="flex flex-wrap gap-1">
          {liens.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-1.5 text-sm font-medium text-ink-soft hover:bg-white hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3 text-sm text-ink-soft">
          <span className="hidden sm:inline">{user.email}</span>
          <BoutonDeconnexion />
        </div>
      </Container>
    </div>
  );
}
