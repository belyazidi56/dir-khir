"use client";

import { useActionState } from "react";
import { Field } from "@/components/ui/Field";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { sendContactMessage } from "@/actions/contactActions";

/* Formulaire public branché sur la Server Action sendContactMessage. */
const initialState = {};

export function ContactForm() {
  const [state, formAction] = useActionState(sendContactMessage, initialState);

  if (state.success) {
    return (
      <p role="status" className="rounded-xl bg-zellige-soft px-5 py-4 text-[15px] text-zellige-deep">
        Votre message a bien été envoyé. Nous répondons en général sous deux jours ouvrés.
      </p>
    );
  }

  return (
    <form action={formAction} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="nom" label="Votre nom" placeholder="Salma Benjelloun" required />
        <Field
          id="email"
          label="Votre email"
          type="email"
          placeholder="salma@exemple.ma"
          autoComplete="email"
          required
        />
      </div>
      <Field
        id="message"
        label="Votre message"
        as="textarea"
        rows={6}
        placeholder="Dites-nous ce qui vous amène."
        required
      />
      {state.error && (
        <p role="alert" className="rounded-xl bg-henna-soft px-4 py-3 text-sm text-henna-deep">
          {state.error}
        </p>
      )}
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs text-ink-soft">
          Nous répondons en général sous deux jours ouvrés.
        </p>
        <SubmitButton pendingLabel="Envoi…">Envoyer le message</SubmitButton>
      </div>
    </form>
  );
}
