/**
 * Données mock (Jour 1) — même forme que les documents MongoDB.
 * À partir du Jour 2 elles servent uniquement au script de seed
 * (scripts/seed.mjs) ; les pages lisent la base via lib/besoins.js.
 */
export { CATEGORIES, getCategorie, formatDate } from "./categories.js";

export const users = [
  { _id: "u1", nom: "Salma Benjelloun", email: "salma@example.com" },
  { _id: "u2", nom: "Youssef El Amrani", email: "youssef@example.com" },
  { _id: "u3", nom: "Khadija Tazi", email: "khadija@example.com" },
  { _id: "u4", nom: "Omar Bennani", email: "omar@example.com" },
  { _id: "u5", nom: "Nadia Chraibi", email: "nadia@example.com" },
  { _id: "u6", nom: "Hamza Idrissi", email: "hamza@example.com" },
  { _id: "u7", nom: "Imane Lahlou", email: "imane@example.com" },
];

export const besoins = [
  {
    _id: "b1",
    titre: "Déménager un canapé et deux armoires au 3e étage",
    description:
      "Je quitte mon appartement à Maârif le samedi 27. Il reste un canapé trois places, deux armoires démontées et une dizaine de cartons. Pas d'ascenseur, mais l'escalier est large. J'ai déjà la camionnette, il me manque deux ou trois paires de bras pendant environ deux heures. Thé et msemen offerts.",
    categorie: "demenagement",
    ville: "Casablanca",
    createdBy: "u1",
    participants: ["u2", "u4"],
    savedBy: ["u3"],
    status: "ouvert",
    urgent: true,
    createdAt: "2026-09-12T09:30:00Z",
  },
  {
    _id: "b2",
    titre: "Cours de maths pour un élève de 2e année bac",
    description:
      "Mon fils prépare le bac sciences maths et bloque sur les suites et les fonctions logarithmiques. Je cherche quelqu'un pour une séance d'une heure par semaine, le mercredi après-midi ou le samedi matin, à Agdal ou en visio. Étudiant en école d'ingénieur bienvenu.",
    categorie: "soutien-scolaire",
    ville: "Rabat",
    createdBy: "u3",
    participants: ["u6"],
    savedBy: ["u1", "u5"],
    status: "ouvert",
    urgent: false,
    createdAt: "2026-09-11T18:10:00Z",
  },
  {
    _id: "b3",
    titre: "Trajet Marrakech → Agadir dimanche matin",
    description:
      "Je dois être à Agadir dimanche avant midi pour un entretien. Je cherche une place dans une voiture qui part de Marrakech entre 7h et 8h. Je participe aux frais d'essence et de péage, et je voyage léger (un sac à dos).",
    categorie: "covoiturage",
    ville: "Marrakech",
    createdBy: "u2",
    participants: [],
    savedBy: [],
    status: "ouvert",
    urgent: true,
    createdAt: "2026-09-11T14:45:00Z",
  },
  {
    _id: "b4",
    titre: "Cherche un vélo d'enfant (6-8 ans) pour la rentrée",
    description:
      "Ma fille commence l'école à Fès-Ville Nouvelle et j'aimerais qu'elle puisse y aller à vélo avec moi. Si vous avez un petit vélo qui dort dans une cave, même à réparer, je viens le chercher et je le remets en état. Je peux donner en échange des livres jeunesse.",
    categorie: "don",
    ville: "Fès",
    createdBy: "u5",
    participants: ["u7"],
    savedBy: ["u2"],
    status: "ouvert",
    urgent: false,
    createdAt: "2026-09-10T08:00:00Z",
  },
  {
    _id: "b5",
    titre: "Monter des meubles pour une association de quartier",
    description:
      "L'association reçoit dix tables et quarante chaises en kit pour sa salle d'étude. On a besoin de quatre personnes bricoleuses un samedi après-midi, tournevis fournis. Le local est à Hay Riad, près de la mosquée. Une belle occasion de rencontrer les voisins.",
    categorie: "autre",
    ville: "Rabat",
    createdBy: "u4",
    participants: ["u1", "u3", "u6", "u7"],
    savedBy: ["u2", "u5"],
    status: "ouvert",
    urgent: false,
    createdAt: "2026-09-09T16:20:00Z",
  },
  {
    _id: "b6",
    titre: "Don de vêtements d'hiver pour une famille de cinq",
    description:
      "Une famille récemment arrivée à Tanger a besoin de manteaux, pulls et chaussures fermées pour l'hiver : deux adultes et trois enfants (4, 9 et 12 ans). Je centralise les dons à Malabata et je peux passer les récupérer en ville le soir.",
    categorie: "don",
    ville: "Tanger",
    createdBy: "u6",
    participants: ["u2", "u5"],
    savedBy: ["u1"],
    status: "ouvert",
    urgent: true,
    createdAt: "2026-09-08T11:00:00Z",
  },
  {
    _id: "b7",
    titre: "Aide en français écrit pour une lettre de motivation",
    description:
      "Je postule à une formation en pâtisserie à Casablanca et j'ai du mal à rédiger ma lettre de motivation. J'aurais besoin d'une heure avec quelqu'un qui écrit bien le français pour relire et corriger ensemble. En visio ça marche très bien.",
    categorie: "soutien-scolaire",
    ville: "Agadir",
    createdBy: "u7",
    participants: [],
    savedBy: [],
    status: "ouvert",
    urgent: false,
    createdAt: "2026-09-07T20:15:00Z",
  },
  {
    _id: "b8",
    titre: "Transporter un réfrigérateur de Salé à Témara",
    description:
      "J'ai récupéré un réfrigérateur en bon état à Salé et je dois le ramener chez moi à Témara. Il me faut une camionnette ou un pick-up et une personne pour le porter avec moi. Je paie le carburant et j'offre le déjeuner.",
    categorie: "demenagement",
    ville: "Salé",
    createdBy: "u2",
    participants: ["u4"],
    savedBy: [],
    status: "termine",
    urgent: false,
    createdAt: "2026-09-04T10:30:00Z",
  },
  {
    _id: "b9",
    titre: "Covoiturage quotidien Bouskoura → Casa Finance City",
    description:
      "Je cherche une ou deux personnes pour partager les trajets du matin (départ 7h30) et du soir (retour 18h) entre Bouskoura et CFC. J'ai une voiture confortable, on alterne les semaines si vous avez aussi un véhicule.",
    categorie: "covoiturage",
    ville: "Casablanca",
    createdBy: "u1",
    participants: ["u3"],
    savedBy: ["u6"],
    status: "ouvert",
    urgent: false,
    createdAt: "2026-09-03T07:50:00Z",
  },
  {
    _id: "b10",
    titre: "Ordinateur portable d'occasion pour une étudiante",
    description:
      "Ma nièce entre en première année de licence à Meknès et n'a pas d'ordinateur pour suivre ses cours. Un portable qui fonctionne, même ancien, lui changerait la vie. Je peux venir le chercher à Meknès ou Fès.",
    categorie: "don",
    ville: "Meknès",
    createdBy: "u3",
    participants: [],
    savedBy: ["u4"],
    status: "termine",
    urgent: false,
    createdAt: "2026-08-30T15:00:00Z",
  },
];

/* ---------- Helpers ---------- */

export function getUser(id) {
  return users.find((u) => u._id === id) ?? null;
}

const byNewest = (a, b) => new Date(b.createdAt) - new Date(a.createdAt);

/** Tous les besoins, les plus récents en premier. */
export function getBesoins() {
  return [...besoins].sort(byNewest);
}

/** Les 6 besoins ouverts les plus récents (page d'accueil). */
export function getRecentBesoins(limit = 6) {
  return getBesoins()
    .filter((b) => b.status === "ouvert")
    .slice(0, limit);
}

export function getBesoinById(id) {
  return besoins.find((b) => b._id === id) ?? null;
}

/** Chiffres pour l'accueil, calculés depuis les mocks. */
export function getStats() {
  const participations = besoins.reduce(
    (n, b) => n + b.participants.length,
    0,
  );
  const villes = new Set(besoins.map((b) => b.ville)).size;
  return {
    besoins: besoins.length,
    participations,
    villes,
    termines: besoins.filter((b) => b.status === "termine").length,
  };
}
