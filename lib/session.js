import { headers } from "next/headers";
import { auth } from "./auth";

/** Session courante côté serveur (Server Components, Route Handlers, Server Actions). */
export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}
