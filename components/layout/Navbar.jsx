import Link from "next/link";
import { Logo } from "./Logo";
import { Container } from "@/components/ui/Container";
import { UserMenu } from "@/components/auth/UserMenu";

const links = [
  { href: "/besoins", label: "Les besoins" },
  { href: "/contact", label: "Contact", hideOnMobile: true },
];

/* Server Component (statique). L'état connecté est géré par UserMenu (client). */
export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-plaster/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Navigation principale" className="flex items-center gap-1 sm:gap-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-3 py-2 text-[15px] font-medium whitespace-nowrap text-ink-soft hover:bg-plaster-deep hover:text-ink ${
                l.hideOnMobile ? "hidden sm:inline-flex" : ""
              }`}
            >
              {l.label}
            </Link>
          ))}
          <UserMenu />
        </nav>
      </Container>
    </header>
  );
}
