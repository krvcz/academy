import type { Metadata } from "next";
import { site } from "./content";

/**
 * CSS jest serwowane jako statyczne pliki z /public/assets — dokładnie w tej kolejności,
 * w jakiej kit „taste-skill” definiuje warstwy. page.css (skopiowany chunk strony
 * referencyjnej) musi iść ostatni, bo nadpisuje tokeny palety.
 */
const stylesheets = [
  "/assets/system.css",
  "/assets/ui/cards.css",
  "/assets/motion/motion.css",
  "/assets/layout/layout.css",
  "/assets/page.css",
];

/** Ustawia html.m-enter przed pierwszym paintem, żeby animacja wejścia nie migała. */
const enterScript = `
document.documentElement.classList.add('m-enter');
setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);
`;

export const metadata: Metadata = {
  title: `${site.name} — edycja styczeń–marzec 2027`,
  description:
    "Trzy miesiące edukacji, które porządkują wiedzę o technologiach laserowych w gabinecie. Dwa webinary i główne szkolenie na żywo. Edycja styczeń–marzec 2027, online.",
  openGraph: {
    title: `${site.name} — edycja styczeń–marzec 2027`,
    description:
      "Dwa webinary i główne szkolenie na żywo: technologie laserowe od podstaw po świadomą inwestycję w urządzenia.",
    type: "website",
    locale: "pl_PL",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pl"
      data-type="service"
      data-radius="soft"
      data-buttons="arrow"
      data-motion=""
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600&family=Open+Sans:wght@400;500;600;700&display=swap"
        />
        {stylesheets.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <script dangerouslySetInnerHTML={{ __html: enterScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
