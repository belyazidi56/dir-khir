"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { StarMark } from "@/components/layout/Logo";
import { CATEGORIES } from "@/lib/categories";
import { categoryStyles } from "@/components/besoins/CategoryBadge";

/* Client Component (fondu à l'affichage de l'image) : les stats viennent du serveur via props. */
export function Hero({ stats }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <section>
      {/* Illustration en plein écran, derrière le contenu */}
      <div className="relative overflow-hidden bg-plaster-deep">
        <Image
          src="/images/hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          onLoad={() => setLoaded(true)}
          className={`object-cover object-[center_60%] transition-opacity duration-700 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
        {/* Voile pour garder le texte lisible sur la photo */}
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-b from-plaster/80 via-plaster/40 to-plaster/70"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-r from-plaster via-plaster/70 to-plaster/10"
        />

        <Container className="relative py-16 sm:py-20 lg:py-28">
          <div className="max-w-2xl">
            <h1 className="text-[2.75rem] leading-[1.05] text-ink sm:text-6xl lg:text-7xl">
              Un coup de main entre voisins.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink">
              Vous déménagez, vous cherchez un vélo pour votre enfant, un
              trajet vers Agadir ou un peu d&apos;aide en maths ? Dites-le
              ici. Quelqu&apos;un près de chez vous peut répondre.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
            <div className="flex flex-wrap gap-3">
              <Button href="/besoins/creer" size="lg">
                Exprimer un besoin
              </Button>
              <Button href="/besoins" variant="outline" size="lg">
                Voir les besoins
              </Button>
            </div>

            <dl className="flex flex-wrap gap-x-10 gap-y-4">
              <Stat value={stats.besoins} label="besoins publiés" />
              <Stat value={stats.participations} label="participations" />
              <Stat value={stats.villes} label="villes" />
            </dl>
          </div>
        </Container>
      </div>

      <CategoryStrip />
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div>
      <dt className="sr-only">{label}</dt>
      <dd className="flex items-baseline gap-2">
        <span className="font-display text-3xl text-ink">{value}</span>
        <span className="text-sm text-ink-soft">{label}</span>
      </dd>
    </div>
  );
}

/* Tuiles zellige : une par catégorie, toutes cliquables. */
function CategoryStrip() {
  return (
    <Container className="py-12 lg:py-16">
      <h2 className="text-2xl sm:text-3xl">Que cherchez-vous ?</h2>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {CATEGORIES.map((cat) => (
          <li key={cat.slug}>
            <Link
              href="/besoins"
              className={`flex aspect-[4/3] flex-col justify-between rounded-2xl p-4 transition-transform hover:-translate-y-0.5 lg:aspect-square ${categoryStyles[cat.color].tile}`}
            >
              <StarMark className="h-7 w-7 opacity-90" />
              <span className="text-sm font-medium leading-tight sm:text-[15px]">
                {cat.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
