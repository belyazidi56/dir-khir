"use client";

import { useState } from "react";

/**
 * Widget flottant (dev) pour simuler l'ISR :
 * - affiche l'heure de génération reçue du serveur,
 * - bouton "Revalider" qui appelle /api/revalidate puis recharge la page,
 *   ce qui force une nouvelle génération et met à jour l'horodatage.
 */
export function IsrWidget({ path, generatedAt }) {
  const [pending, setPending] = useState(false);
  const [flash, setFlash] = useState(false);

  async function handleRevalidate() {
    setPending(true);
    try {
      await fetch("/api/revalidate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path }),
      });
      // Recharge pour récupérer la version fraîchement régénérée.
      setFlash(true);
      window.location.reload();
    } finally {
      setPending(false);
    }
  }

  return (
    <div
      className={`fixed bottom-4 right-4 z-[9999] w-64 rounded-2xl border border-line bg-white/95 p-4 shadow-lg backdrop-blur transition-colors ${
        flash ? "border-zellige" : ""
      }`}
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
        ISR · démo
      </p>

      <dl className="mt-2 space-y-1 text-xs text-ink-soft">
        <div className="flex justify-between gap-2">
          <dt>Chemin</dt>
          <dd className="font-mono text-ink">{path}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt>Généré à</dt>
          <dd className="font-mono text-ink">{generatedAt}</dd>
        </div>
      </dl>

      <button
        type="button"
        onClick={handleRevalidate}
        disabled={pending}
        className="mt-3 w-full rounded-full bg-zellige px-3 py-2 text-sm font-medium text-plaster transition-colors hover:bg-zellige-deep disabled:opacity-60"
      >
        {pending ? "Régénération…" : "Revalider maintenant"}
      </button>
    </div>
  );
}
