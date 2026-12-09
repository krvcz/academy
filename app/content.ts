/**
 * Cała treść strony w jednym miejscu.
 * Źródło: Google Doc „Akademia Technologii Laserowych – opis”.
 * Nie dodawaj tu faktów, których nie ma w dokumencie.
 */

export const site = {
  name: "Akademia Technologii Laserowych",
  edition: "Edycja: styczeń–marzec 2027 · online",
  url: "https://aestheticconsulting.pl",
  urlLabel: "aestheticconsulting.pl",
  copyright: "© 2026 Aesthetic Consulting. Wszelkie prawa zastrzeżone.",
};

export const nav = [
  { href: "#o-akademii", label: "O Akademii" },
  { href: "#dla-kogo", label: "Dla kogo" },
  { href: "#program", label: "Program" },
  { href: "#pakiety", label: "Pakiety" },
  { href: "#prowadzace", label: "Prowadzące" },
  { href: "#faq", label: "FAQ" },
];

export const hero = {
  eyebrow: "Edycja styczeń–marzec 2027 · online",
  title: "Akademia Technologii Laserowych",
  lead: "Trzy miesiące edukacji, które porządkują całą wiedzę o technologiach laserowych w gabinecie: od tego, jak działa laser, przez dobór technologii i parametrów, po bezpieczeństwo pracy i świadomą inwestycję w urządzenia.",
  meta: "Start: 12 stycznia 2027, godz. 19:30 · online",
  /** Pierwszy webinar Akademii — do niego odlicza licznik. */
  countdownTarget: "2027-01-12T19:30:00+01:00",
  primaryCta: { href: "#pakiety", label: "Wybierz pakiet" },
  secondaryCta: { href: "#program", label: "Zobacz program" },
  image: {
    src: "/media/prowadzace-wspolne.jpg",
    alt: "Anna Gorloff i Magdalena Ziółkowska-Jakubowska – prowadzące Akademię Technologii Laserowych",
    width: 1126,
    height: 2000,
    position: "50% 30%",
  },
};

export const about = {
  heading: "O Akademii",
  sub: "Trzy miesiące, które porządkują wiedzę o laserach w gabinecie.",
  lead: "Akademia łączy dwa webinary i główne szkolenie na żywo w jeden spójny program: od podstaw działania laserów, przez przegląd technologii i parametry, po bezpieczeństwo pracy i świadomą inwestycję w urządzenia.",
  text: "Zamiast fragmentów z różnych kursów, manuali i rozmów z przedstawicielami handlowymi dostajesz spójny obraz wszystkich technologii — i rozumiesz, dlaczego dana technologia działa na konkretne wskazanie.",
  facts: [
    { label: "czas trwania", value: "3 miesiące" },
    { label: "modułów szkolenia", value: "8" },
    { label: "5% rabatu na urządzenie dla uczestników", value: "do 4 450 zł" },
  ],
};

export const audience = {
  heading: "Dla kogo jest Akademia",
  items: [
    {
      icon: "sparkles" as const,
      title: "Dla kosmetologów",
      text: "Pracujesz na laserach i chcesz przewidywalnych, bezpiecznych efektów.",
    },
    {
      icon: "building" as const,
      title: "Dla właścicieli gabinetów",
      text: "Planujesz zakup urządzenia i chcesz zainwestować świadomie.",
    },
    {
      icon: "compass" as const,
      title: "Dla osób przed inwestycją",
      text: "Chcesz wreszcie zrozumieć, czym naprawdę różnią się technologie laserowe.",
    },
  ],
};

export const benefits = {
  heading: "Co da Ci Akademia",
  image: {
    src: "/media/szkolenie-wyklad.jpg",
    alt: "Anna Gorloff omawia laser tulowy podczas wykładu dla kosmetologów",
    width: 1200,
    height: 1800,
    position: "50% 78%",
  },
  items: [
    {
      title: "Uporządkujesz wiedzę",
      text: "Zamiast fragmentów z różnych kursów, manuali i rozmów z przedstawicielami handlowymi będziesz mieć spójny obraz wszystkich technologii.",
    },
    {
      title: "Zrozumiesz, a nie tylko zapamiętasz",
      text: "Dlaczego dana technologia działa na konkretne wskazanie.",
    },
    {
      title: "Dobierzesz parametry świadomie",
      text: "Zamiast przepisywać je z tabeli.",
    },
    {
      title: "Pewniej wybierzesz technologię",
      text: "Do skóry, wskazania i fototypu.",
    },
    {
      title: "Zwiększysz bezpieczeństwo zabiegów",
      text: "I ograniczysz ryzyko powikłań.",
    },
    {
      title: "Przekonująco wytłumaczysz klientce",
      text: "Dlaczego proponujesz właśnie ten zabieg.",
    },
    {
      title: "Podejmiesz lepszą decyzję o zakupie",
      text: "Jeśli planujesz urządzenie, wybierzesz je świadomie.",
    },
  ],
};

export const program = {
  heading: "Jak wygląda Akademia",
  scheduleHeading: "Harmonogram",
  schedule: [
    {
      date: "12.01.2027, 19:30",
      text: "Webinar „Zanim kupisz laser: 3 błędy, które kosztują gabinet najwięcej” + bonus: jak dobrać technologię do rodzaju przebarwienia",
    },
    {
      date: "17.02.2027, 19:30",
      text: "Webinar „3 błędy, przez które zabieg laserowy kończy się powikłaniem” + bonus: praca z blizną",
    },
    {
      date: "14.03.2027, 10:00–15:30",
      text: "Główne szkolenie online na żywo",
    },
  ],
  modulesHeading: "Zakres szkolenia",
  modules: [
    "Podstawy działania laserów",
    "Przegląd technologii laserowych i ich wskazań",
    "Rodzaje laserów frakcyjnych: różnice w działaniu i zastosowaniu",
    "Parametry: jak je czytać i rozumieć",
    "Przebarwienia: rodzaje i dobór technologii",
    "Bezpieczeństwo pracy i powikłania",
    "Światło szerokopasmowe: działanie, zastosowanie i różnice w porównaniu z laserem",
    "Case study i pytania z gabinetu",
  ],
};

export const speakers = {
  heading: "Prowadzące",
  items: [
    {
      name: "Anna Gorloff",
      role: "Właścicielka Aesthetic Consulting",
      text: "Od kilkunastu lat związana z branżą beauty, ekspertka technologii laserowych i świadomej inwestycji w technologie beauty. Przeszkoliła setki klientów i pomaga gabinetom świadomie wybierać technologie, łącząc wiedzę techniczną z praktyką.",
      image: {
        src: "/media/anna-gorloff.jpg",
        alt: "Portret Anny Gorloff",
        width: 600,
        height: 750,
      },
    },
    {
      name: "Magdalena Ziółkowska-Jakubowska",
      role: "Kosmetolog i pielęgniarka",
      text: "Od ponad 10 lat związana z branżą beauty, praktyk laseroterapii i szkoleniowiec technologii laserowych. Łączy wiedzę medyczną z kosmetologiczną, dzięki czemu tłumaczy działanie laserów i zasady bezpiecznej pracy jasno i praktycznie.",
      image: {
        src: "/media/magdalena-ziolkowska.jpg",
        alt: "Portret Magdaleny Ziółkowskiej-Jakubowskiej",
        width: 600,
        height: 750,
      },
    },
  ],
};

export type PackageId = "silver" | "gold" | "diamond";

export const packages = {
  heading: "Pakiety",
  sub: "Ceny po webinarze 1.0.",
  items: [
    {
      id: "silver" as PackageId,
      name: "Silver",
      tagline: "Cała Akademia i nagrania.",
      price: "1 990 zł",
      priceBefore: "2 490 zł",
    },
    {
      id: "gold" as PackageId,
      name: "Gold",
      tagline: "Akademia plus grupowa sesja pytań na żywo.",
      price: "2 290 zł",
      priceBefore: "2 890 zł",
    },
    {
      id: "diamond" as PackageId,
      name: "Diamond",
      tagline: "Pełny pakiet: sesja strategiczna i konsultacja indywidualna.",
      price: "3 290 zł",
      priceBefore: "3 990 zł",
    },
  ],
  features: [
    {
      label: "Webinar styczniowy i lutowy",
      value: { silver: true, gold: true, diamond: true },
    },
    {
      label: "Akademia Technologii Laserowych",
      value: { silver: true, gold: true, diamond: true },
    },
    {
      label: "Skrypt, certyfikat, nagrania (dostęp 3 miesiące)",
      value: { silver: true, gold: true, diamond: true },
    },
    {
      label: "Grupowa sesja pytań na żywo z Anią i Magdą",
      value: { silver: false, gold: true, diamond: true },
    },
    {
      label:
        "Ekskluzywna biznesowa sesja strategiczna Twojego biznesu beauty z Anną Gorloff (wartość 2 500 zł)",
      value: { silver: false, gold: false, diamond: true },
    },
    {
      label:
        "Konsultacja indywidualna z Magdaleną Ziółkowską-Jakubowską (temat wybierasz Ty)",
      value: { silver: false, gold: false, diamond: true },
    },
  ],
  note: "Dla wszystkich uczestników: 5% rabatu na urządzenie z oferty Aesthetic Consulting, czyli nawet 4 450 zł.",
};

export const payment = {
  heading: "Jak dołączyć do Akademii",
  sub: "Płatność przelewem. Wybierz pakiet i zarezerwuj miejsce.",
  badge: "Edycja styczeń–marzec 2027 · online",
  steps: [
    {
      title: "Wybierz pakiet",
      text: "Silver, Gold albo Diamond — zakres każdego pakietu porównasz w sekcji Pakiety.",
    },
    {
      title: "Opłać udział przelewem",
      text: "W tytule przelewu wpisz „Akademia 2027”, nazwę pakietu oraz swoje imię i nazwisko.",
    },
    {
      title: "Zarezerwuj miejsce",
      text: "Możesz wpłacić zadatek 300 zł, który blokuje cenę — resztę dopłacasz do startu Akademii.",
    },
  ],
  bank: {
    recipient: "Aesthetic Consulting sp. z o.o.",
    address: "Stefana Batorego 18/108",
    nip: "7011290991",
    bankName: "MBank",
    account: "97 1140 2004 0000 3202 8630 5174",
    accountRaw: "97114020040000320286305174",
    titleTemplate: "Akademia 2027 – [pakiet] – imię i nazwisko",
  },
  prices: "Kwoty pakietów: Silver 1 990 zł · Gold 2 290 zł · Diamond 3 290 zł",
  notes: [
    "Dla wszystkich uczestników: 5% rabatu na urządzenie z oferty Aesthetic Consulting, czyli nawet 4 450 zł.",
    "Dołączasz później? Nagrania wcześniejszych części Akademii dostaniesz w pakiecie.",
  ],
  image: {
    src: "/media/szkolenie-grupa.jpg",
    alt: "Kosmetolożki z certyfikatami po szkoleniu Aesthetic Consulting, obok urządzenia laserowego",
    width: 1400,
    height: 1866,
    position: "50% 58%",
  },
};

export const faq = {
  heading: "FAQ",
  sub: "Krótkie odpowiedzi przed startem Akademii.",
  items: [
    {
      id: "online",
      question: "Czy Akademia odbywa się online?",
      answer:
        "Tak. Dwa webinary odbywają się online o godz. 19:30 (12 stycznia i 17 lutego 2027), a główne szkolenie online na żywo — 14 marca 2027 w godz. 10:00–15:30.",
    },
    {
      id: "nagrania",
      question: "Jak długo mam dostęp do nagrań?",
      answer:
        "Nagrania, skrypt i certyfikat są częścią każdego pakietu. Dostęp do nagrań trwa 3 miesiące.",
    },
    {
      id: "pozniej",
      question: "Czy mogę dołączyć później?",
      answer:
        "Tak. Nagrania wcześniejszych części Akademii dostaniesz w pakiecie.",
    },
    {
      id: "platnosc",
      question: "Jak wygląda płatność?",
      answer:
        "Przelewem na konto Aesthetic Consulting sp. z o.o. Możesz opłacić udział jednorazowo albo wpłacić zadatek 300 zł, który blokuje cenę — resztę dopłacasz do startu Akademii.",
    },
    {
      id: "certyfikat",
      question: "Czy dostanę certyfikat?",
      answer:
        "Tak. Skrypt, certyfikat i nagrania otrzymuje każdy uczestnik Akademii.",
    },
    {
      id: "rabat",
      question: "Czy dostanę rabat na urządzenie?",
      answer:
        "Tak. Wszyscy uczestnicy otrzymują 5% rabatu na urządzenie z oferty Aesthetic Consulting, czyli nawet 4 450 zł.",
    },
  ],
};
