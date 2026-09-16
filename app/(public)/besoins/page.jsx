import { Container } from "@/components/ui/Container";
import { BesoinFilters } from "@/components/besoins/BesoinFilters";
import { getBesoins } from "@/lib/besoins";

export const metadata = {
  title: "Tous les besoins",
};

/*
 * Mode de rendu : ISR — la liste est publique, indexée, et peut tolérer
 * 30 s de retard. Le filtre est un Client Component (CSR) qui reçoit
 * la liste complète en props.
 */
export const revalidate = 30;

export default async function BesoinsPage() {
  const besoins = await getBesoins();

  return (
    <Container className="py-12 lg:py-16">
      <header className="max-w-2xl">
        <h1 className="text-4xl sm:text-5xl">Tous les besoins</h1>
        <p className="mt-3 text-lg text-ink-soft">
          Choisissez-en un et proposez votre aide.
        </p>
      </header>

      <BesoinFilters besoins={besoins} />
    </Container>
  );
}
