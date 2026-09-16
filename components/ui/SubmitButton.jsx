"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/Button";

/*
 * Bouton submit conscient de l'état `pending` du <form> parent.
 * Doit être rendu DANS le <form action={...}> (useFormStatus).
 */
export function SubmitButton({
  children,
  pendingLabel,
  variant = "primary",
  size = "md",
  className = "",
}) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" variant={variant} size={size} className={className} disabled={pending}>
      {pending ? (pendingLabel ?? children) : children}
    </Button>
  );
}
