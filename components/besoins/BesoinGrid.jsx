import { BesoinCard } from "./BesoinCard";

export function BesoinGrid({ besoins, emptyMessage = "Aucun besoin pour le moment." }) {
  if (besoins.length === 0) {
    return (
      <div className="rounded-tile border border-dashed border-line bg-white/60 p-10 text-center text-ink-soft">
        {emptyMessage}
      </div>
    );
  }
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {besoins.map((besoin) => (
        <BesoinCard key={besoin._id} besoin={besoin} />
      ))}
    </div>
  );
}
