import { Container } from "@/components/ui/Container";
import { BesoinGrid } from "@/components/besoins/BesoinGrid";
import { getSession } from "@/lib/session";
import dbConnect from "@/lib/db";
import Besoin from "@/models/Besoin";
import { serializeBesoin } from "@/lib/besoins";

export const metadata = { title: "Besoins enregistrés" };

/* SSR : liste personnalisée, alimentée par la Server Action toggleSave. */
export default async function BesoinsEnregistresPage() {
  const session = await getSession();

  await dbConnect();
  const docs = await Besoin.find({ savedBy: session.user.id })
    .populate("createdBy", "name")
    .sort({ createdAt: -1 })
    .lean();

  return (
    <Container className="py-12 lg:py-16">
      <h1 className="text-4xl sm:text-5xl">Besoins enregistrés</h1>
      <p className="mt-3 text-lg text-ink-soft">
        Les besoins que vous avez mis de côté pour y revenir.
      </p>
      <div className="mt-8">
        <BesoinGrid
          besoins={docs.map(serializeBesoin)}
          emptyMessage="Aucun besoin enregistré. Sur la page d'un besoin, cliquez « Enregistrer » pour le retrouver ici."
        />
      </div>
    </Container>
  );
}
