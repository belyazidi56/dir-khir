import { redirect } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DashboardNav } from "@/components/layout/DashboardNav";
import { getSession } from "@/lib/session";

/*
 * Layout du groupe (dashboard) : pages réservées aux connectés.
 * Niveau 2 de protection (après proxy.js) : validation complète de la session.
 * Lire headers() ici rend toutes ces pages dynamiques (SSR) — voulu.
 */
export default async function DashboardLayout({ children }) {
  const session = await getSession();
  if (!session) redirect("/connexion");

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <DashboardNav user={session.user} />
        {children}
      </main>
      <Footer />
    </>
  );
}
