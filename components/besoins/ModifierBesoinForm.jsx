"use client";

import { useActionState } from "react";
import { Field } from "@/components/ui/Field";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { CATEGORIES } from "@/lib/categories";
import { updateBesoin } from "@/actions/besoinActions";

/* Modification via la Server Action updateBesoin. L'id passe en champ caché. */
const initialState = {};

export function ModifierBesoinForm({ besoin }) {
  const [state, formAction] = useActionState(updateBesoin, initialState);

  return (
    <form
      action={formAction}
      className="mt-10 grid gap-5 rounded-tile border border-line bg-white p-6 sm:p-8"
      noValidate
    >
      <input type="hidden" name="id" value={besoin._id} />

      <Field
        id="titre"
        label="Titre"
        defaultValue={besoin.titre}
        maxLength={100}
        required
      />
      <Field
        id="description"
        label="Description"
        as="textarea"
        rows={6}
        defaultValue={besoin.description}
        required
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="categorie"
          label="Catégorie"
          as="select"
          defaultValue={besoin.categorie}
          required
        >
          {CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.label}
            </option>
          ))}
        </Field>
        <Field id="ville" label="Ville" defaultValue={besoin.ville} required />
      </div>
      <label className="flex items-center gap-3 text-[15px]">
        <input
          type="checkbox"
          name="urgent"
          defaultChecked={besoin.urgent}
          className="h-4 w-4 accent-henna"
        />
        C&apos;est urgent (dans les 48 h)
      </label>

      {state.error && (
        <p role="alert" className="rounded-xl bg-henna-soft px-4 py-3 text-sm text-henna-deep">
          {state.error}
        </p>
      )}

      <div className="flex items-center justify-end gap-4 pt-2">
        <SubmitButton pendingLabel="Modification…">Enregistrer les modifications</SubmitButton>
      </div>
    </form>
  );
}
