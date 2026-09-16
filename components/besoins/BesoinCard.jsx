import Image from "next/image";
import Link from "next/link";
import { getCategorie, formatDate } from "@/lib/categories";
import { CategoryBadge, categoryStyles } from "./CategoryBadge";
import { StatusBadge } from "./StatusBadge";

/**
 * Carte réutilisable d'un besoin.
 * Utilisée sur l'accueil, la liste /besoins et plus tard le profil.
 */
export function BesoinCard({ besoin }) {
  const cat = getCategorie(besoin.categorie);
  const auteur = besoin.createdBy;
  const nbParticipants = besoin.participants.length;
  const termine = besoin.status === "termine";

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-tile border border-line bg-white transition-colors hover:border-ink/50 ${
        termine ? "opacity-75" : ""
      }`}
    >
      {/* Illustration de la catégorie + liseré de couleur */}
      <div className="relative aspect-[2/1] overflow-hidden bg-plaster-deep">
        <Image
          src={cat.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className={`h-1.5 ${categoryStyles[cat.color].band}`} aria-hidden />

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <CategoryBadge slug={besoin.categorie} />
          <StatusBadge status={besoin.status} urgent={besoin.urgent} />
        </div>

        <h3 className="text-xl leading-snug text-ink">
          <Link
            href={`/besoins/${besoin._id}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {besoin.titre}
          </Link>
        </h3>

        <p className="line-clamp-2 text-[15px] leading-relaxed text-ink-soft">
          {besoin.description}
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4 text-sm">
          <div className="flex flex-col gap-0.5 text-ink-soft">
            <span className="font-medium text-ink">{besoin.ville}</span>
            <span>
              {auteur?.nom?.split(" ")[0] ?? "Anonyme"} · {formatDate(besoin.createdAt)}
            </span>
          </div>
          <ParticipantsPill count={nbParticipants} />
        </div>
      </div>
    </article>
  );
}

export function ParticipantsPill({ count, size = "sm" }) {
  const label =
    count === 0
      ? "Aucun participant"
      : count === 1
        ? "1 participant"
        : `${count} participants`;
  const sizing = size === "md" ? "px-3.5 py-2 text-sm" : "px-3 py-1.5 text-xs";
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full bg-plaster font-medium text-ink ${sizing}`}
    >
      <PeopleIcon />
      {label}
    </span>
  );
}

function PeopleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
      <circle cx="6" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M1.5 13c.5-2.5 2.3-4 4.5-4s4 1.5 4.5 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="11.5" cy="5.5" r="2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M11.5 9.5c1.8 0 3 1.2 3.3 3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
