import { getCategorie } from "@/lib/categories";

/* Classes statiques pour que Tailwind les détecte au build. */
export const categoryStyles = {
  henna: {
    badge: "bg-henna-soft text-henna-deep",
    band: "bg-henna",
    tile: "bg-henna text-plaster",
  },
  zellige: {
    badge: "bg-zellige-soft text-zellige-deep",
    band: "bg-zellige",
    tile: "bg-zellige text-plaster",
  },
  indigo: {
    badge: "bg-indigo-soft text-indigo-maj",
    band: "bg-indigo-maj",
    tile: "bg-indigo-maj text-plaster",
  },
  saffron: {
    badge: "bg-saffron-soft text-henna-deep",
    band: "bg-saffron",
    tile: "bg-saffron text-ink",
  },
  ink: {
    badge: "bg-plaster-deep text-ink-soft",
    band: "bg-ink-soft",
    tile: "bg-ink text-plaster",
  },
};

export function CategoryBadge({ slug, size = "sm" }) {
  const cat = getCategorie(slug);
  const styles = categoryStyles[cat.color];
  const sizing = size === "md" ? "px-3.5 py-1.5 text-sm" : "px-2.5 py-1 text-xs";
  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ${styles.badge} ${sizing}`}
    >
      {cat.label}
    </span>
  );
}
