/**
 * Bloc de chargement générique.
 * Utilise la couleur `line` du thème et un pulse discret.
 */
export function Skeleton({ className = "" }) {
  return (
    <div
      aria-hidden
      className={`animate-pulse rounded-lg bg-line/70 ${className}`}
    />
  );
}
