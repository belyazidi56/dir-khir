/**
 * Référentiel des catégories de besoins (statique, partagé client/serveur)
 * et helpers de formatage.
 */
/* Illustrations générées avec ElevenLabs (gpt-image-2), stockées dans public/images. */
export const CATEGORIES = [
  {
    slug: "demenagement",
    label: "Déménagement",
    color: "henna",
    image: "/images/cat-demenagement.webp",
    alt: "Deux personnes portent un canapé rouge sous une arche, des cartons à côté.",
  },
  {
    slug: "don",
    label: "Don de matériel",
    color: "zellige",
    image: "/images/cat-don.webp",
    alt: "Des mains tendent un petit vélo vert, un carton de vêtements chauds au premier plan.",
  },
  {
    slug: "covoiturage",
    label: "Covoiturage",
    color: "indigo",
    image: "/images/cat-covoiturage.webp",
    alt: "Une petite voiture jaune avec trois passagers roule entre des collines et un arganier.",
  },
  {
    slug: "soutien-scolaire",
    label: "Soutien scolaire",
    color: "saffron",
    image: "/images/cat-soutien-scolaire.webp",
    alt: "Un adulte aide un adolescent à faire ses devoirs autour d'un thé à la menthe.",
  },
  {
    slug: "autre",
    label: "Autre",
    color: "ink",
    image: "/images/cat-autre.webp",
    alt: "Quatre voisins montent une table et empilent des chaises dans une salle lumineuse.",
  },
];

export const STATUS = [
  { value: "ouvert", label: "Ouverts" },
  { value: "termine", label: "Terminés" },
];

export function getCategorie(slug) {
  return CATEGORIES.find((c) => c.slug === slug) ?? CATEGORIES.at(-1);
}

export function formatDate(iso) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
  }).format(new Date(iso));
}
