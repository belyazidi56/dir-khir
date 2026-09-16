import { Container } from "@/components/ui/Container";

/* C'est une vraie séquence, d'où la numérotation. */
const etapes = [
  {
    titre: "Dites ce dont vous avez besoin",
    texte:
      "Un titre, quelques lignes, une catégorie et votre ville. Ça prend deux minutes et c'est visible par tout le monde.",
  },
  {
    titre: "Des voisins répondent",
    texte:
      "Chacun peut participer à un besoin ou l'enregistrer pour y revenir. Vous voyez en un coup d'œil combien de personnes sont là.",
  },
  {
    titre: "Vous marquez le besoin comme fait",
    texte:
      "Quand c'est réglé, vous le clôturez. Il reste visible pour montrer que ça marche.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-zellige text-plaster">
      <Container className="py-16 lg:py-20">
        <h2 className="max-w-md text-3xl sm:text-4xl">Comment ça marche</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
          {etapes.map((e, i) => (
            <li key={e.titre} className="flex gap-4 md:flex-col">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-saffron font-display text-lg text-ink">
                {i + 1}
              </span>
              <div>
                <h3 className="font-sans text-lg font-semibold">{e.titre}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-plaster/80">
                  {e.texte}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
