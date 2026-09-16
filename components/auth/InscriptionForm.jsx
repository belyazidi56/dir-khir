"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Field } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";

export function InscriptionForm() {
  const router = useRouter();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const formData = new FormData(e.currentTarget);

    const { error } = await authClient.signUp.email({
      name: formData.get("nom"),
      email: formData.get("email"),
      password: formData.get("password"),
    });

    setLoading(false);
    if (error) {
      setError(
        error.code === "USER_ALREADY_EXISTS"
          ? "Un compte existe déjà avec cet email."
          : error.message || "Inscription impossible. Réessayez.",
      );
      return;
    }

    router.push("/profil");
    router.refresh(); // les Server Components relisent la session
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5" noValidate>
      <Field id="nom" label="Votre nom" placeholder="Salma Benjelloun" autoComplete="name" required />
      <Field id="email" label="Email" type="email" placeholder="vous@exemple.ma" autoComplete="email" required />
      <Field
        id="password"
        label="Mot de passe"
        type="password"
        hint="Au moins 6 caractères."
        autoComplete="new-password"
        minLength={6}
        required
      />
      {error && (
        <p role="alert" className="rounded-xl bg-henna-soft px-4 py-3 text-sm text-henna-deep">
          {error}
        </p>
      )}
      <Button type="submit" className="mt-2" disabled={loading}>
        {loading ? "Création du compte…" : "Créer mon compte"}
      </Button>
    </form>
  );
}
