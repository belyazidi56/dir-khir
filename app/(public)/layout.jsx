import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

/**
 * Layout du groupe (public) : Navbar + Footer.
 * Le groupe (dashboard) aura son propre layout au Jour 2/4.
 */
export default function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
