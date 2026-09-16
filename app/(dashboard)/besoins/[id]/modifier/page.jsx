import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { ModifierBesoinForm } from "@/components/besoins/ModifierBesoinForm";
import { getBesoinById } from "@/lib/besoins";
import { getSession } from "@/lib/session";

export const metadata = { title: "Modifier un besoin" };

/*
 * SSR, protégée (layout dashboard + proxy). Seul le propriétaire peut
 * modifier : vérification côté serveur avant même de rendre le formulaire.
 */
export default async function ModifierBesoinPage({ params }) {
  const { id } = await params;
  const [session, besoin] = await Promise.all([getSession(), getBesoinById(id)]);

  if (!besoin || besoin.status === "termine" || session?.user.id !== besoin.createdBy._id)
    notFound();

  return (
    <Container className="py-12 lg:py-16">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-4xl sm:text-5xl">Modifier le besoin</h1>
        <p className="mt-3 text-lg text-ink-soft">
          Mettez à jour les informations — les participants verront la nouvelle version.
        </p>
        <ModifierBesoinForm besoin={besoin} />
      </div>
    </Container>
  );
}
