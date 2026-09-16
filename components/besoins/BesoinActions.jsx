"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toggleParticipation, toggleSave } from "@/actions/besoinActions";
import { SubmitButton } from "@/components/ui/SubmitButton";

const initialState = {};

/* Après le succès d'une action sans redirect, rafraîchir le RSC courant. */
function useRefreshOnSuccess(state) {
  const router = useRouter();
  useEffect(() => {
    if (state.success) router.refresh();
  }, [state.success, router]);
}

export function BoutonParticipation({ besoinId, dejaParticipant, termine }) {
  const [state, formAction] = useActionState(toggleParticipation, initialState);
  useRefreshOnSuccess(state);

  if (termine) return null;

  return (
    <form action={formAction} className="w-full">
      <input type="hidden" name="id" value={besoinId} />
      {state.error && (
        <p role="alert" className="mb-2 text-sm text-henna-deep">
          {state.error}
        </p>
      )}
      <SubmitButton pendingLabel="…" className="w-full">{dejaParticipant ? "Se retirer" : "Participer"}</SubmitButton>
    </form>
  );
}

export function BoutonEnregistrer({ besoinId, dejaEnregistre }) {
  const [state, formAction] = useActionState(toggleSave, initialState);
  useRefreshOnSuccess(state);

  return (
    <form action={formAction} className="w-full">
      <input type="hidden" name="id" value={besoinId} />
      {state.error && (
        <p role="alert" className="mb-2 text-sm text-henna-deep">
          {state.error}
        </p>
      )}
      <SubmitButton variant="outline" pendingLabel="…" className="w-full">
        {dejaEnregistre ? "Retirer des favoris" : "Enregistrer"}
      </SubmitButton>
    </form>
  );
}
