import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { StarMark } from "@/components/layout/Logo";

export default function BesoinNotFound() {
  return (
    <Container className="py-24 text-center">
      <StarMark className="mx-auto h-14 w-14 text-line" />
      <h1 className="mt-6 text-4xl">Ce besoin n&apos;existe pas</h1>
      <p className="mx-auto mt-3 max-w-md text-ink-soft">
        Il a peut-être été supprimé par son auteur, ou l&apos;adresse est
        incomplète.
      </p>
      <div className="mt-8">
        <Button href="/besoins">Retour à la liste</Button>
      </div>
    </Container>
  );
}
