"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, STATUS } from "@/lib/categories";
import { BesoinGrid } from "./BesoinGrid";

/**
 * Filtre côté client (CSR) : reçoit la liste complète du Server Component
 * et ne garde en état que les critères choisis. Aucune requête réseau.
 */
export function BesoinFilters({ besoins }) {
  const [categorie, setCategorie] = useState("toutes");
  const [status, setStatus] = useState("tous");

  const filtres = useMemo(
    () =>
      besoins.filter(
        (b) =>
          (categorie === "toutes" || b.categorie === categorie) &&
          (status === "tous" || b.status === status),
      ),
    [besoins, categorie, status],
  );

  const actif = categorie !== "toutes" || status !== "tous";

  function reset() {
    setCategorie("toutes");
    setStatus("tous");
  }

  return (
    <>
      <div
        role="group"
        aria-label="Filtrer les besoins"
        className="mt-8 flex flex-wrap items-center gap-2 border-y border-line py-4"
      >
        <span className="mr-2 text-sm text-ink-soft">Catégorie :</span>
        <Chip active={categorie === "toutes"} onClick={() => setCategorie("toutes")}>
          Toutes
        </Chip>
        {CATEGORIES.map((c) => (
          <Chip
            key={c.slug}
            active={categorie === c.slug}
            onClick={() => setCategorie(c.slug)}
          >
            {c.label}
          </Chip>
        ))}

        <span className="mx-2 hidden h-5 w-px bg-line sm:block" aria-hidden />
        <span className="mr-2 text-sm text-ink-soft sm:sr-only">Statut :</span>
        <Chip active={status === "tous"} onClick={() => setStatus("tous")}>
          Tous
        </Chip>
        {STATUS.map((s) => (
          <Chip key={s.value} active={status === s.value} onClick={() => setStatus(s.value)}>
            {s.label}
          </Chip>
        ))}
      </div>

      <p className="mt-4 flex items-center gap-3 text-sm text-ink-soft" aria-live="polite">
        {filtres.length === 0
          ? "Aucun besoin ne correspond."
          : filtres.length === 1
            ? "1 besoin affiché"
            : `${filtres.length} besoins affichés`}
        {actif && (
          <button
            type="button"
            onClick={reset}
            className="rounded-full px-2.5 py-1 font-medium text-henna hover:bg-henna-soft"
          >
            Réinitialiser
          </button>
        )}
      </p>

      <div className="mt-6">
        <BesoinGrid
          besoins={filtres}
          emptyMessage="Aucun besoin pour ces critères. Essayez une autre catégorie ou retirez le filtre de statut."
        />
      </div>
    </>
  );
}

function Chip({ children, active = false, onClick }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
        active
          ? "bg-ink text-plaster"
          : "bg-white text-ink-soft hover:bg-plaster-deep hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}
