import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";
import { BesoinGridSkeleton } from "@/components/besoins/BesoinCardSkeleton";

export default function Loading() {
  return (
    <>
      {/* Hero */}
      <div className="relative overflow-hidden bg-plaster-deep">
        <Container className="py-16 sm:py-20 lg:py-28">
          <div className="max-w-2xl space-y-5">
            <Skeleton className="h-14 w-11/12 sm:h-16" />
            <Skeleton className="h-14 w-8/12 sm:h-16" />
            <Skeleton className="mt-6 h-5 w-full max-w-xl" />
            <Skeleton className="h-5 w-10/12 max-w-xl" />
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
            <div className="flex gap-3">
              <Skeleton className="h-13 w-44 rounded-full" />
              <Skeleton className="h-13 w-36 rounded-full" />
            </div>
            <div className="flex gap-10">
              <Skeleton className="h-9 w-24" />
              <Skeleton className="h-9 w-24" />
              <Skeleton className="h-9 w-16" />
            </div>
          </div>
        </Container>
      </div>

      {/* Bande catégories */}
      <Container className="py-12 lg:py-16">
        <Skeleton className="h-8 w-48" />
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[4/3] rounded-2xl lg:aspect-square" />
          ))}
        </div>
      </Container>

      {/* Derniers besoins */}
      <Container className="py-16 lg:py-20">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-3">
            <Skeleton className="h-9 w-64" />
            <Skeleton className="h-5 w-72" />
          </div>
          <Skeleton className="h-11 w-24 rounded-full" />
        </div>
        <div className="mt-8">
          <BesoinGridSkeleton count={6} />
        </div>
      </Container>
    </>
  );
}
