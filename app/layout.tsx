import type { Metadata } from "next";
import { Fraunces, Jost, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jost",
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
    <html lang="pl" className={`h-full antialiased ${fraunces.variable} ${manrope.variable} ${jost.variable}`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
