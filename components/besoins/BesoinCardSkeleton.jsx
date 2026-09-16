import { Skeleton } from "@/components/ui/Skeleton";

/**
 * Squelette d'une carte de besoin, calqué sur BesoinCard :
 * image 2:1, liseré, badges, titre, 2 lignes, pied de carte.
 */
export function BesoinCardSkeleton() {
  return (
    <article className="flex flex-col overflow-hidden rounded-tile border border-line bg-white">
      <Skeleton className="aspect-2/1 w-full rounded-none" />
      <div className="h-1.5 bg-line/60" aria-hidden />

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-center gap-2">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>

        <Skeleton className="h-6 w-3/4" />

        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
          <div className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-32" />
          </div>
          <Skeleton className="h-7 w-24 rounded-full" />
        </div>
      </div>
    </article>
  );
}

export function BesoinGridSkeleton({ count = 6 }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <BesoinCardSkeleton key={i} />
      ))}
    </div>
  );
}
