import Link from "next/link";
import { Logo } from "./Logo";
import { Container } from "@/components/ui/Container";

const colonnes = [
  {
    titre: "Plateforme",
    liens: [
      { href: "/besoins", label: "Tous les besoins" },
      { href: "/besoins/creer", label: "Exprimer un besoin" },
      { href: "/contact", label: "Nous écrire" },
    ],
  },
  {
    titre: "Compte",
    liens: [
      { href: "/connexion", label: "Connexion" },
      { href: "/inscription", label: "Créer un compte" },
      { href: "/profil", label: "Mon profil" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-plaster-deep/60">
      <Container className="grid gap-10 py-14 sm:grid-cols-[1.5fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
            Un coup de main entre voisins. Dir Khir relie celles et ceux qui
            ont besoin d&apos;aide à celles et ceux qui peuvent la donner,
            partout au Maroc.
          </p>
        </div>

        {colonnes.map((col) => (
          <div key={col.titre}>
            <h3 className="font-sans text-sm font-semibold text-ink">{col.titre}</h3>
            <ul className="mt-4 space-y-2.5">
              {col.liens.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[15px] text-ink-soft hover:text-ink hover:underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <div className="border-t border-line">
        <Container className="flex flex-wrap items-center justify-between gap-2 py-5 text-sm text-ink-soft">
          <span>© {new Date().getFullYear()} Dir Khir — projet fil rouge, formation Next.js</span>
          <span>Fait avec soin à Casablanca</span>
        </Container>
      </div>
    </footer>
  );
}
