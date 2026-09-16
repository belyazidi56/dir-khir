"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Field } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";

export function ConnexionForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Retour vers la page protégée demandée (posé par proxy.js)
  const redirect = searchParams.get("redirect");
  const destination = redirect?.startsWith("/") ? redirect : "/profil";

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const formData = new FormData(e.currentTarget);

    const { error } = await authClient.signIn.email({
      email: formData.get("email"),
      password: formData.get("password"),
    });

    setLoading(false);
    if (error) {
      setError("Email ou mot de passe incorrect.");
      return;
    }

    router.push(destination);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5" noValidate>
      <Field id="email" label="Email" type="email" placeholder="vous@exemple.ma" autoComplete="email" required />
      <Field id="password" label="Mot de passe" type="password" autoComplete="current-password" required />
      {error && (
        <p role="alert" className="rounded-xl bg-henna-soft px-4 py-3 text-sm text-henna-deep">
          {error}
        </p>
      )}
      <Button type="submit" className="mt-2" disabled={loading}>
        {loading ? "Connexion…" : "Se connecter"}
      </Button>
    </form>
  );
}
