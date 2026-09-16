import { Container } from "@/components/ui/Container";

/* Squelette affiché pendant le rendu serveur de la page détail (SSR). */
export default function BesoinLoading() {
  return (
    <Container className="py-10 lg:py-16" aria-busy="true" aria-label="Chargement du besoin">
      <div className="h-4 w-40 animate-pulse rounded-full bg-plaster-deep" />
      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <div>
          <div className="aspect-[21/9] animate-pulse rounded-tile bg-plaster-deep" />
          <div className="mt-8 flex gap-2">
            <div className="h-7 w-28 animate-pulse rounded-full bg-plaster-deep" />
            <div className="h-7 w-20 animate-pulse rounded-full bg-plaster-deep" />
          </div>
          <div className="mt-5 h-12 w-3/4 animate-pulse rounded-lg bg-plaster-deep" />
          <div className="mt-3 h-12 w-1/2 animate-pulse rounded-lg bg-plaster-deep" />
          <div className="mt-8 space-y-3">
            <div className="h-4 w-full animate-pulse rounded-full bg-plaster-deep" />
            <div className="h-4 w-11/12 animate-pulse rounded-full bg-plaster-deep" />
            <div className="h-4 w-4/5 animate-pulse rounded-full bg-plaster-deep" />
          </div>
        </div>
        <div className="h-64 animate-pulse rounded-tile bg-plaster-deep" />
      </div>
    </Container>
  );
}
