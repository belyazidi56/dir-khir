import { Container } from "@/components/ui/Container";
import { BesoinGrid } from "@/components/besoins/BesoinGrid";
import { getSession } from "@/lib/session";
import dbConnect from "@/lib/db";
import Besoin from "@/models/Besoin";
import { serializeBesoin } from "@/lib/besoins";

export const metadata = { title: "Mon profil" };

/* SSR : données personnalisées, session requise (garantie par le layout). */
export default async function ProfilPage() {
  const session = await getSession();
  const userId = session.user.id;

  await dbConnect();
  const [mesBesoins, mesParticipations] = await Promise.all([
    Besoin.find({ createdBy: userId }).populate("createdBy", "name").sort({ createdAt: -1 }).lean(),
    Besoin.find({ participants: userId }).populate("createdBy", "name").sort({ createdAt: -1 }).lean(),
  ]);

  const aides = mesBesoins.reduce((n, b) => n + (b.participants?.length ?? 0), 0);

  return (
    <Container className="py-12 lg:py-16">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl sm:text-5xl">Bonjour, {session.user.name.split(" ")[0]}</h1>
          <p className="mt-2 text-ink-soft">{session.user.email}</p>
        </div>
        <dl className="flex gap-8">
          <Stat value={mesBesoins.length} label="besoins créés" />
          <Stat value={mesParticipations.length} label="participations" />
          <Stat value={aides} label="personnes venues vous aider" />
        </dl>
      </header>

      <section className="mt-14">
        <h2 className="text-2xl sm:text-3xl">Mes besoins créés</h2>
        <div className="mt-6">
          <BesoinGrid
            besoins={mesBesoins.map(serializeBesoin)}
            emptyMessage="Vous n'avez pas encore publié de besoin. C'est le moment : « Exprimer un besoin » ci-dessus."
          />
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl sm:text-3xl">Mes participations</h2>
        <div className="mt-6">
          <BesoinGrid
            besoins={mesParticipations.map(serializeBesoin)}
            emptyMessage="Vous ne participez à aucun besoin pour l'instant. Parcourez la liste et proposez votre aide."
          />
        </div>
      </section>
    </Container>
  );
}

function Stat({ value, label }) {
  return (
    <div>
      <dt className="sr-only">{label}</dt>
      <dd className="flex flex-col">
        <span className="font-display text-3xl text-ink">{value}</span>
        <span className="text-sm text-ink-soft">{label}</span>
      </dd>
    </div>
  );
}
