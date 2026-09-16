"use client";

import { useActionState } from "react";
import { Field } from "@/components/ui/Field";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { CATEGORIES } from "@/lib/categories";
import { createBesoin } from "@/actions/besoinActions";

/*
 * Création via la Server Action createBesoin (formAction).
 * Succès → redirect("/besoins") côté serveur. Erreurs → state.error.
 */
const initialState = {};

export function CreerBesoinForm() {
  const [state, formAction] = useActionState(createBesoin, initialState);

  return (
    <form
      action={formAction}
      className="mt-10 grid gap-5 rounded-tile border border-line bg-white p-6 sm:p-8"
      noValidate
    >
      <Field id="titre" label="Titre" placeholder="Déménager un canapé au 3e étage" maxLength={100} required />
      <Field
        id="description"
        label="Description"
        as="textarea"
        rows={6}
        placeholder="Quand, où, combien de personnes, ce que vous fournissez (camionnette, thé, outils…)."
        required
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="categorie" label="Catégorie" as="select" defaultValue="" required>
          <option value="" disabled>
            Choisir…
          </option>
          {CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.label}
            </option>
          ))}
        </Field>
        <Field id="ville" label="Ville" placeholder="Casablanca" required />
      </div>
      <label className="flex items-center gap-3 text-[15px]">
        <input type="checkbox" name="urgent" className="h-4 w-4 accent-henna" />
        C&apos;est urgent (dans les 48 h)
      </label>

      {state.error && (
        <p role="alert" className="rounded-xl bg-henna-soft px-4 py-3 text-sm text-henna-deep">
          {state.error}
        </p>
      )}

      <div className="flex items-center justify-between gap-4 pt-2">
        <p className="text-xs text-ink-soft">Visible par tout le monde dès la publication.</p>
        <SubmitButton pendingLabel="Publication…">Publier le besoin</SubmitButton>
      </div>
    </form>
  );
}
