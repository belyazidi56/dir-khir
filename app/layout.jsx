import { Young_Serif, Instrument_Sans } from "next/font/google";
import "./globals.css";

const youngSerif = Young_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-young-serif",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_URL ?? "http://localhost:3000"),
  title: {
    default: "Dir Khir — Entraide entre citoyens",
    template: "%s · Dir Khir",
  },
  description:
    "Dir Khir met en relation des citoyens qui ont besoin d'un coup de main et ceux qui peuvent le donner : déménagement, dons, covoiturage, soutien scolaire.",
  openGraph: {
    title: "Dir Khir — Un coup de main entre voisins",
    description:
      "Exprimez un besoin, proposez votre aide. Une plateforme d'entraide entre citoyens au Maroc.",
    images: [{ url: "/images/hero.webp", width: 1280, height: 720 }],
    locale: "fr_MA",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fr"
      className={`${youngSerif.variable} ${instrumentSans.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      {/* suppressHydrationWarning : des extensions (ColorZilla, Grammarly…) ajoutent des attributs sur <body> avant l’hydratation */}
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
