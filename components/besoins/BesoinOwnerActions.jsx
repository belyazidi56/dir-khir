"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { markAsDone, deleteBesoin } from "@/actions/besoinActions";
import { SubmitButton } from "@/components/ui/SubmitButton";

const initialState = {};

export function MarkAsDoneButton({ besoinId }) {
  const [state, formAction] = useActionState(markAsDone, initialState);
  const router = useRouter();

  useEffect(() => {
    if (state.success) router.refresh();
  }, [state.success, router]);

  return (
    <form action={formAction} className="w-full">
      <input type="hidden" name="id" value={besoinId} />
      {state.error && (
        <p role="alert" className="mb-2 text-sm text-henna-deep">
          {state.error}
        </p>
      )}
      <SubmitButton variant="subtle" size="sm" pendingLabel="Mise à jour…" className="w-full">
        Marquer comme fait
      </SubmitButton>
    </form>
  );
}

export function DeleteButton({ besoinId }) {
  const [state, formAction] = useActionState(deleteBesoin, initialState);

  function handleSubmit(e) {
    if (!confirm("Supprimer ce besoin définitivement ?")) e.preventDefault();
  }

  return (
    <form action={formAction} onSubmit={handleSubmit} className="w-full">
      <input type="hidden" name="id" value={besoinId} />
      {state.error && (
        <p role="alert" className="mb-2 text-sm text-henna-deep">
          {state.error}
        </p>
      )}
      <SubmitButton variant="danger" size="sm" pendingLabel="Suppression…" className="w-full">
        Supprimer
      </SubmitButton>
    </form>
  );
}
