import { Container } from "@/components/ui/Container";
import { CreerBesoinForm } from "@/components/besoins/CreerBesoinForm";

export const metadata = { title: "Exprimer un besoin" };

/* SSR (auth via le layout). Le formulaire (client) appelle la Server Action createBesoin. */
export default function CreerBesoinPage() {
  return (
    <Container className="py-12 lg:py-16">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-4xl sm:text-5xl">Exprimer un besoin</h1>
        <p className="mt-3 text-lg text-ink-soft">
          Soyez concret : ce qu&apos;il faut faire, où, et quand. Plus c&apos;est clair,
          plus vite quelqu&apos;un répond.
        </p>
        <CreerBesoinForm />
      </div>
    </Container>
  );
}
