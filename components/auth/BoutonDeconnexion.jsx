"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/Button";

export function BoutonDeconnexion({ variant = "ghost", size = "sm", className = "" }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSignOut() {
    setLoading(true);
    await authClient.signOut();
    router.push("/");
    router.refresh(); // indispensable : les Server Components relisent la session
  }

  return (
    <Button variant={variant} size={size} className={className} onClick={handleSignOut} disabled={loading}>
      {loading ? "Déconnexion…" : "Se déconnecter"}
    </Button>
  );
}
