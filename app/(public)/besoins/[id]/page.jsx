import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CategoryBadge } from "@/components/besoins/CategoryBadge";
import { StatusBadge } from "@/components/besoins/StatusBadge";
import { ParticipantsPill } from "@/components/besoins/BesoinCard";
import { BoutonParticipation, BoutonEnregistrer } from "@/components/besoins/BesoinActions";
import { MarkAsDoneButton, DeleteButton } from "@/components/besoins/BesoinOwnerActions";
import { getBesoinById } from "@/lib/besoins";
import { getSession } from "@/lib/session";
import { getCategorie, formatDate } from "@/lib/categories";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const besoin = await getBesoinById(id);
  return { title: besoin ? besoin.titre : "Besoin introuvable" };
}

/*
 * Mode de rendu : SSR — nombre de participants toujours à jour, boutons
 * dépendant de la session. Les mutations passent par les Server Actions
 * (actions/besoinActions.js) ; le panneau propriétaire n'est rendu
 * qu'au propriétaire (vérification côté serveur).
 */
export const dynamic = "force-dynamic";

export default async function BesoinDetailPage({ params }) {
  const { id } = await params;
  const [session, besoin] = await Promise.all([getSession(), getBesoinById(id)]);
  if (!besoin) notFound();

  const auteur = besoin.createdBy;
  const cat = getCategorie(besoin.categorie);
  const participants = besoin.participants;
  const termine = besoin.status === "termine";

  const userId = session?.user.id;
  const estProprietaire = Boolean(userId && auteur?._id === userId);
  const dejaParticipant = Boolean(
    userId && participants.some((p) => p._id === userId),
  );
  const dejaEnregistre = Boolean(
    userId && (besoin.savedBy ?? []).includes(userId),
  );

  return (
    <Container className="py-10 lg:py-16">
      <nav aria-label="Fil d'Ariane" className="text-sm text-ink-soft">
        <Link href="/besoins" className="hover:text-ink hover:underline">
          Tous les besoins
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <span className="text-ink">{besoin.ville}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-16">
        {/* Colonne principale */}
        <article>
          <figure className="mb-8 overflow-hidden rounded-tile border border-line bg-plaster-deep">
            <Image
              src={cat.image}
              alt={cat.alt}
              width={1280}
              height={720}
              priority
              sizes="(min-width: 1024px) 768px, 100vw"
              className="aspect-[21/9] w-full object-cover"
            />
          </figure>

          <div className="flex flex-wrap items-center gap-2">
            <CategoryBadge slug={besoin.categorie} size="md" />
            <StatusBadge status={besoin.status} urgent={besoin.urgent} size="md" />
          </div>

          <h1 className="mt-5 text-4xl leading-tight sm:text-5xl">
            {besoin.titre}
          </h1>

          <p className="mt-4 text-ink-soft">
            Publié par{" "}
            <span className="font-medium text-ink">{auteur?.nom}</span> ·{" "}
            {besoin.ville} · {formatDate(besoin.createdAt)}
          </p>

          <div className="mt-8 max-w-prose text-lg leading-relaxed text-ink">
            {besoin.description}
          </div>

          <section className="mt-12 border-t border-line pt-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl">Qui participe</h2>
              <ParticipantsPill count={participants.length} size="md" />
            </div>
            {participants.length === 0 ? (
              <p className="mt-4 text-ink-soft">
                Personne pour l&apos;instant. Soyez la première personne à répondre.
              </p>
            ) : (
              <ul className="mt-5 flex flex-wrap gap-3">
                {participants.map((p) => (
                  <li
                    key={p._id}
                    className="flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4"
                  >
                    <Avatar nom={p.nom} />
                    <span className="text-[15px] font-medium">{p.nom}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </article>

        {/* Panneau d'actions */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-tile border border-line bg-white p-6">
            <h2 className="text-xl">
              {termine ? "Ce besoin est terminé" : "Vous pouvez aider ?"}
            </h2>
            <p className="mt-1 text-sm text-ink-soft">
              {termine
                ? "Merci à toutes les personnes qui ont participé."
                : "Rejoignez les participants ou gardez ce besoin de côté."}
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              {session ? (
                <>
                  <BoutonParticipation
                    besoinId={besoin._id}
                    dejaParticipant={dejaParticipant}
                    termine={termine}
                  />
                  <BoutonEnregistrer besoinId={besoin._id} dejaEnregistre={dejaEnregistre} />
                </>
              ) : (
                <Button href="/connexion" variant="primary">
                  Se connecter pour aider
                </Button>
              )}
            </div>
            {!session && (
              <p className="mt-4 text-xs text-ink-soft">
                Il faut être connecté pour participer ou enregistrer un besoin.
              </p>
            )}
          </div>

          {estProprietaire && (
            <div className="mt-4 rounded-tile border border-line bg-white p-6">
              <h2 className="text-xl">
                Vous êtes l&apos;auteur ?
              </h2>
              <p className="mt-1 text-sm text-ink-soft">
                {termine
                  ? "Ce besoin est terminé : il n'est plus modifiable."
                  : "Gérez votre besoin : modifiez les détails ou clôturez-le une fois l'aide reçue."}
              </p>
              {!termine && (
                <>
                  <div className="mt-5 flex flex-col items-stretch gap-2.5">
                    <Button
                      href={`/besoins/${besoin._id}/modifier`}
                      variant="subtle"
                      size="sm"
                      className="w-full"
                    >
                      Modifier
                    </Button>
                    <MarkAsDoneButton besoinId={besoin._id} />
                  </div>
                  <div className="my-5 border-t border-line" aria-hidden />
                </>
              )}
              <div className={`flex flex-col items-stretch ${termine ? "mt-5" : ""}`}>
                <DeleteButton besoinId={besoin._id} />
              </div>
            </div>
          )}
        </aside>
      </div>
    </Container>
  );
}

function Avatar({ nom }) {
  const initiales = nom
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
  return (
    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zellige-soft text-xs font-semibold text-zellige-deep">
      {initiales}
    </span>
  );
}
