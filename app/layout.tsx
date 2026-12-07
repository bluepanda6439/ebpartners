import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";

// Nagłówki: Source Serif 4, tekst: Inter. Oba mają polskie znaki, cyrylicę i turecki.
const sourceSerif = Source_Serif_4({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-source-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EB Partners | Pomoc administracyjna",
  description:
    "Pomoc administracyjna dla cudzoziemców i pracodawców w Polsce. Dokumentacja pobytowa i związana z zatrudnieniem oraz kontakt z urzędami.",
  openGraph: {
    title: "EB Partners | Pomoc administracyjna",
    description:
      "Pomoc administracyjna dla cudzoziemców i pracodawców w Polsce. Dokumentacja pobytowa i związana z zatrudnieniem oraz kontakt z urzędami.",
    siteName: "EB Partners",
    locale: "pl_PL",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "EB Partners | Pomoc administracyjna",
    description:
      "Pomoc administracyjna dla cudzoziemców i pracodawców w Polsce. Dokumentacja pobytowa i związana z zatrudnieniem oraz kontakt z urzędami.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className={`h-full antialiased ${sourceSerif.variable} ${inter.variable}`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
