"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

/* Erreur serveur (≠ 404) sur le segment /besoins/[id]. Doit être un Client Component. */
export default function BesoinError({ reset }) {
  return (
    <Container className="py-24 text-center">
      <h1 className="text-4xl">Impossible d&apos;afficher ce besoin</h1>
      <p className="mx-auto mt-3 max-w-md text-ink-soft">
        Une erreur est survenue côté serveur. Réessayez dans un instant.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Button onClick={reset}>Réessayer</Button>
        <Button href="/besoins" variant="outline">
          Retour à la liste
        </Button>
      </div>
    </Container>
  );
}
