import { createAuthClient } from "better-auth/react";

/* Client pour les Client Components ("use client") : signUp / signIn / signOut / useSession */
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_URL,
});
