import type { Locale } from "@/lib/i18n";

export type ServiceItem = {
  title: string;
  description: string;
  /** Nowa usługa, wyróżniona plakietką. */
  isNew?: boolean;
};

export type HomeCopy = {
  nav: {
    services: string;
    business: string;
    blog: string;
    about: string;
    faq: string;
    cta: string;
    newPost: string;
  };
  hero: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    body: string;
    individualCta: string;
    businessCta: string;
    stats: Array<{ value: string; label: string }>;
    latestPost: string;
    readPost: string;
    quote: string;
    quoteSource: string;
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    newBadge: string;
    items: ServiceItem[];
  };
  business: {
    eyebrow: string;
    title: string;
    body: string;
    cta: string;
    items: ServiceItem[];
  };
  steps: {
    eyebrow: string;
    title: string;
    items: Array<{ title: string; description: string }>;
  };
  blog: {
    eyebrow: string;
    title: string;
    all: string;
    read: string;
    minutes: string;
    newsletterTitle: string;
    newsletterBody: string;
    newsletterCta: string;
    newsletterSubject: string;
  };
  faqSwitch: { individual: string; business: string };
  footer: {
    tagline: string;
    services: string;
    blog: string;
    contact: string;
    scopeNote: string;
    serviceLinks: string[];
    blogLinks: string[];
  };
};

const en: HomeCopy = {
  nav: {
    services: "Services",
    business: "For employers",
    blog: "Blog",
    about: "About us",
    faq: "FAQ",
    cta: "Contact us",
    newPost: "New post",
  },
  hero: {
    eyebrow: "Residence · Work · Paperwork in Poland",
    titleStart: "Paperwork in Poland, ",
    titleAccent: "in order",
    titleEnd: " from the very first document.",
    body: "We help foreign nationals and employers collect residence and employment documents, prepare applications and stay in touch with the office.",
    individualCta: "I am a foreign national",
    businessCta: "I am an employer",
    stats: [
      { value: "7", label: "languages" },
      { value: "17+", label: "years of combined experience" },
      { value: "Weekly", label: "posts on regulatory changes" },
    ],
    latestPost: "Latest post",
    readPost: "Read the post",
    quote: "“Thank you so much for your assistance, guidance and patience.”",
    quoteSource: "Client, after a positive decision",
  },
  services: {
    eyebrow: "For foreign nationals",
    title: "Full support, from application to decision.",
    intro: "Every case starts with a checklist. You always know what is ready, what is missing and what comes next.",
    newBadge: "New",
    items: [
      { title: "Temporary residence documents", description: "Work, studies, family reunification, business. We collect documents according to the office checklist." },
      { title: "Permanent residence and EU long-term resident documents", description: "We organize documents confirming your period of stay, income and insurance." },
      { title: "Online applications in the MOS system", description: "We help you set up an account, enter your data into the electronic application and attach scanned documents.", isNew: true },
      { title: "Responding to an office request", description: "We collect the missing attachments listed in the request, within the deadline set by the office." },
      { title: "Getting started in Poland", description: "PESEL, address registration, Trusted Profile, tax ID, bank account. Everything you need in the first weeks.", isNew: true },
      { title: "Polish citizenship documents", description: "Collecting documents for recognition as a Polish citizen, together with sworn translators.", isNew: true },
    ],
  },
  business: {
    eyebrow: "For employers",
    title: "Employing foreigners? We take over the paperwork.",
    body: "Ongoing cooperation, one point of contact and a deadline calendar that reminds you about expiring documents before they become a problem.",
    cta: "Ask about B2B cooperation",
    items: [
      { title: "Work permit and notification paperwork", description: "Documents for work permits, declarations and mandatory notifications to the labour office." },
      { title: "Document expiry calendar", description: "We track when your employees’ permits and residence cards expire and remind you in advance.", isNew: true },
      { title: "Onboarding employees from abroad", description: "From residence documents to PESEL and address registration. One contact for your HR team.", isNew: true },
      { title: "Ongoing administrative support", description: "A plan matched to the number of employees. Fixed schedule and a monthly report." },
    ],
  },
  steps: {
    eyebrow: "How we work",
    title: "Four steps, no guesswork.",
    items: [
      { title: "Conversation", description: "You describe your situation and the office deadline. We agree the scope of help." },
      { title: "Checklist", description: "You get a list of documents based on the office’s requirements." },
      { title: "Preparation", description: "We collect attachments and fill in applications ready for signature." },
      { title: "Contact with the office", description: "We keep track of appointments, requests and the status of your case." },
    ],
  },
  blog: {
    eyebrow: "Blog · new post every Monday",
    title: "Regulatory changes, explained in plain language.",
    all: "All posts",
    read: "Read",
    minutes: "min read",
    newsletterTitle: "Regulatory updates straight to your inbox",
    newsletterBody: "Once a week, no spam. Unsubscribe at any time.",
    newsletterCta: "Subscribe",
    newsletterSubject: "Newsletter subscription",
  },
  faqSwitch: { individual: "Foreign nationals", business: "Employers" },
  footer: {
    tagline: "Administrative support for foreign nationals and employers. Wrocław and all of Poland online.",
    services: "Services",
    blog: "Blog",
    contact: "Contact",
    scopeNote: "E&B Partners provides administrative and organizational support with documents and formalities. We do not provide legal advice or legal representation.",
    serviceLinks: ["Temporary and permanent residence", "Work permits", "MOS online applications", "Support for employers"],
    blogLinks: ["Regulatory changes", "Step-by-step guides", "For employers"],
  },
};

const pl: HomeCopy = {
  nav: {
    services: "Usługi",
    business: "Dla firm",
    blog: "Blog",
    about: "O nas",
    faq: "FAQ",
    cta: "Skontaktuj się",
    newPost: "Nowy wpis",
  },
  hero: {
    eyebrow: "Pobyt · Praca · Formalności w Polsce",
    titleStart: "Formalności w Polsce, ",
    titleAccent: "uporządkowane",
    titleEnd: " od pierwszego dokumentu.",
    body: "Pomagamy cudzoziemcom i pracodawcom skompletować dokumenty pobytowe i związane z zatrudnieniem, przygotować wnioski i utrzymać kontakt z urzędem.",
    individualCta: "Jestem cudzoziemcem",
    businessCta: "Jestem pracodawcą",
    stats: [
      { value: "7", label: "języków obsługi" },
      { value: "17+", label: "lat łącznego doświadczenia" },
      { value: "Co tydzień", label: "nowy wpis o zmianach w przepisach" },
    ],
    latestPost: "Najnowszy wpis",
    readPost: "Przeczytaj wpis",
    quote: "„Thank you so much for your assistance, guidance and patience.”",
    quoteSource: "Opinia klienta po decyzji pozytywnej",
  },
  services: {
    eyebrow: "Dla cudzoziemców",
    title: "Pełen zakres pomocy, od wniosku do decyzji.",
    intro: "Każda sprawa zaczyna się od listy kontrolnej. Wiesz, co jest gotowe, czego brakuje i jaki jest następny krok.",
    newBadge: "Nowość",
    items: [
      { title: "Dokumenty do pobytu czasowego", description: "Praca, studia, łączenie z rodziną, działalność gospodarcza. Kompletujemy dokumenty według wykazu urzędu." },
      { title: "Dokumenty do pobytu stałego i rezydenta długoterminowego UE", description: "Porządkujemy dokumentację potwierdzającą okres pobytu, dochody i ubezpieczenie." },
      { title: "Wnioski online w systemie MOS", description: "Pomagamy założyć konto, wprowadzić Twoje dane do wniosku elektronicznego i dołączyć skany załączników.", isNew: true },
      { title: "Odpowiedź na wezwanie urzędu", description: "Kompletujemy brakujące załączniki wskazane w wezwaniu, w terminie podanym przez urząd." },
      { title: "Start w Polsce", description: "PESEL, meldunek, Profil Zaufany, NIP, konto w banku. Wszystko, czego potrzeba w pierwszych tygodniach.", isNew: true },
      { title: "Dokumenty do obywatelstwa polskiego", description: "Kompletowanie dokumentów do uznania za obywatela polskiego, we współpracy z tłumaczami przysięgłymi.", isNew: true },
    ],
  },
  business: {
    eyebrow: "Dla pracodawców",
    title: "Zatrudniasz cudzoziemców? Przejmiemy papierologię.",
    body: "Stała współpraca, jeden opiekun i kalendarz terminów, który przypomina o wygasających dokumentach, zanim stanie się to problemem.",
    cta: "Zapytaj o współpracę B2B",
    items: [
      { title: "Dokumentacja zezwoleń na pracę i powiadomień", description: "Dokumentacja do zezwoleń, oświadczeń i obowiązkowych powiadomień urzędu pracy." },
      { title: "Kalendarz ważności dokumentów", description: "Pilnujemy terminów wygasania zezwoleń i kart pobytu Twoich pracowników. Przypominamy z wyprzedzeniem.", isNew: true },
      { title: "Onboarding pracownika z zagranicy", description: "Od dokumentów pobytowych po PESEL i meldunek. Jeden kontakt dla działu HR.", isNew: true },
      { title: "Stała obsługa administracyjna", description: "Zakres dopasowany do liczby pracowników. Stałe terminy i raport miesięczny." },
    ],
  },
  steps: {
    eyebrow: "Jak pracujemy",
    title: "Cztery kroki, zero zgadywania.",
    items: [
      { title: "Rozmowa", description: "Opisujesz sytuację i termin z urzędu. Ustalamy zakres pomocy." },
      { title: "Lista kontrolna", description: "Dostajesz listę dokumentów według wykazu urzędu." },
      { title: "Przygotowanie", description: "Kompletujemy załączniki i wypełniamy wnioski do podpisu." },
      { title: "Kontakt z urzędem", description: "Pilnujemy wizyt, wezwań i statusu sprawy." },
    ],
  },
  blog: {
    eyebrow: "Blog · nowy wpis co poniedziałek",
    title: "Zmiany w przepisach, wyjaśnione po ludzku.",
    all: "Wszystkie wpisy",
    read: "Czytaj",
    minutes: "min czytania",
    newsletterTitle: "Zmiany w przepisach prosto na maila",
    newsletterBody: "Raz w tygodniu, bez spamu. Możesz wypisać się w każdej chwili.",
    newsletterCta: "Zapisz się",
    newsletterSubject: "Zapis na newsletter",
  },
  faqSwitch: { individual: "Cudzoziemcy", business: "Pracodawcy" },
  footer: {
    tagline: "Pomoc administracyjna dla cudzoziemców i pracodawców. Wrocław i cała Polska online.",
    services: "Usługi",
    blog: "Blog",
    contact: "Kontakt",
    scopeNote: "E&B Partners świadczy usługi administracyjne i organizacyjne w zakresie dokumentów i formalności. Nie świadczymy pomocy prawnej ani zastępstwa procesowego.",
    serviceLinks: ["Pobyt czasowy i stały", "Zezwolenia na pracę", "Wnioski w systemie MOS", "Obsługa pracodawców"],
    blogLinks: ["Zmiany w przepisach", "Poradniki krok po kroku", "Dla firm"],
  },
};

export function getHomeCopy(locale: Locale): HomeCopy {
  // Nowe sekcje są na razie po polsku i angielsku; pozostałe języki dostają wersję angielską.
  return locale === "pl" ? pl : en;
}
