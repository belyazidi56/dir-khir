import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = {
  title: "Contact",
};

/* Page statique (SSG) : aucune donnée à récupérer. */
export default function ContactPage() {
  return (
    <Container className="py-12 lg:py-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <header>
          <h1 className="text-4xl sm:text-5xl">Nous écrire</h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Une question sur la plateforme, un problème avec un besoin, une
            idée pour améliorer Dir Khir ? Ce formulaire arrive directement
            chez l&apos;équipe.
          </p>
          <figure className="mt-8 overflow-hidden rounded-tile border border-line bg-plaster-deep">
            <Image
              src="/images/contact.webp"
              alt="Une boîte aux lettres verte sur un mur en tadelakt, une enveloppe glissée dedans, un plateau de thé sur l'étagère en dessous."
              width={1280}
              height={720}
              sizes="(min-width: 1024px) 420px, 100vw"
              className="aspect-[16/10] w-full object-cover object-[center_40%]"
            />
          </figure>
          <dl className="mt-8 space-y-4 text-[15px]">
            <div>
              <dt className="font-medium text-ink">Signaler un contenu</dt>
              <dd className="text-ink-soft">
                Indiquez le titre du besoin concerné dans votre message.
              </dd>
            </div>
            <div>
              <dt className="font-medium text-ink">Associations</dt>
              <dd className="text-ink-soft">
                Vous animez une association de quartier ? Écrivez-nous, on a
                des choses à vous proposer.
              </dd>
            </div>
          </dl>
        </header>

        <div className="rounded-tile border border-line bg-white p-6 sm:p-8">
          <ContactForm />
        </div>
      </div>
    </Container>
  );
}
