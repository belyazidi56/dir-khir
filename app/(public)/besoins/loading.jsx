import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";
import { BesoinGridSkeleton } from "@/components/besoins/BesoinCardSkeleton";

export default function Loading() {
  return (
    <Container className="py-12 lg:py-16">
      <header className="max-w-2xl">
        <h1 className="text-4xl sm:text-5xl">Tous les besoins</h1>
        <p className="mt-3 text-lg text-ink-soft">
          Choisissez-en un et proposez votre aide.
        </p>
      </header>

      {/* Barre de filtres */}
      <div className="mt-8 flex flex-wrap items-center gap-2 border-y border-line py-4">
        <Skeleton className="h-4 w-12" />
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-8 w-24 rounded-full" />
        ))}
      </div>

      <div className="mt-8">
        <BesoinGridSkeleton count={9} />
      </div>
    </Container>
  );
}
