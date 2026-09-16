import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { InscriptionForm } from "@/components/auth/InscriptionForm";

export const metadata = { title: "Inscription" };

/* SSG : page statique, formulaire client. */
export default function InscriptionPage() {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-md rounded-tile border border-line bg-white p-8">
        <h1 className="text-3xl">Créer un compte</h1>
        <p className="mt-2 text-ink-soft">Gratuit, et il ne faut qu&apos;un email.</p>
        <div className="mt-8">
          <InscriptionForm />
        </div>
        <p className="mt-6 text-center text-sm text-ink-soft">
          Déjà inscrit ?{" "}
          <Link href="/connexion" className="font-medium text-henna hover:underline">
            Se connecter
          </Link>
        </p>
      </div>
    </Container>
  );
}
