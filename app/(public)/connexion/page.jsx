import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { ConnexionForm } from "@/components/auth/ConnexionForm";

export const metadata = { title: "Connexion" };

/* SSG : la page est statique, le formulaire est un Client Component. */
export default function ConnexionPage() {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-md rounded-tile border border-line bg-white p-8">
        <h1 className="text-3xl">Se connecter</h1>
        <p className="mt-2 text-ink-soft">Bon retour parmi nous.</p>
        <div className="mt-8">
          {/* useSearchParams() dans le formulaire → Suspense requis pour le prérendu */}
          <Suspense>
            <ConnexionForm />
          </Suspense>
        </div>
        <p className="mt-6 text-center text-sm text-ink-soft">
          Pas encore de compte ?{" "}
          <Link href="/inscription" className="font-medium text-henna hover:underline">
            Créer un compte
          </Link>
        </p>
      </div>
    </Container>
  );
}
