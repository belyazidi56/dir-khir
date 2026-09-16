import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { BesoinGrid } from "@/components/besoins/BesoinGrid";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getRecentBesoins, getStats } from "@/lib/besoins";

/*
 * Mode de rendu : ISR — page publique, fort trafic, les 6 derniers besoins
 * peuvent avoir 60 s de retard (revalidatePath("/") après mutation au Jour 3).
 */
export const revalidate = 60;

export default async function HomePage() {
  const [besoins, stats] = await Promise.all([getRecentBesoins(6), getStats()]);

  return (
    <>
      <Hero stats={stats} />
      <HowItWorks />

      <section>
        <Container className="py-16 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl">Les derniers besoins</h2>
              <p className="mt-2 text-ink-soft">
                Six demandes publiées récemment, encore ouvertes.
              </p>
            </div>
            <Button href="/besoins" variant="ghost">
              Tout voir
            </Button>
          </div>
          <div className="mt-8">
            <BesoinGrid besoins={besoins} />
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <div className="relative overflow-hidden rounded-tile bg-henna px-6 py-12 text-plaster sm:px-12 sm:py-16">
            {/* Motif zellige généré, en fond discret */}
            <div
              aria-hidden
              className="absolute inset-0 bg-[url('/images/pattern.webp')] bg-cover bg-center opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-henna via-henna/85 to-henna/40" aria-hidden />
            <div className="relative max-w-2xl">
              <h2 className="text-3xl sm:text-4xl">
                Vous avez un besoin ? Dites-le.
              </h2>
              <p className="mt-4 text-lg text-plaster/85">
                Créez un compte gratuit, publiez votre demande et laissez le
                quartier faire le reste.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/inscription" size="lg" variant="light">
                  Créer un compte
                </Button>
                <Button href="/besoins" size="lg" variant="outline-light">
                  Parcourir les besoins
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
