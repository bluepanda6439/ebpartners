"use client";

import { useEffect, useState } from "react";

export type HeroBackgroundVariant = "dokumenty" | "paszport" | "wroclaw";

const variants: HeroBackgroundVariant[] = ["dokumenty", "paszport", "wroclaw"];

/** Do podglądu: ?tlo=dokumenty | paszport | wroclaw w adresie strony. */
export function useHeroBackgroundVariant(
  fallback: HeroBackgroundVariant = "dokumenty",
) {
  const [variant, setVariant] = useState<HeroBackgroundVariant>(fallback);

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("tlo");
    if (variants.includes(value as HeroBackgroundVariant)) {
      const frame = window.requestAnimationFrame(() =>
        setVariant(value as HeroBackgroundVariant),
      );
      return () => window.cancelAnimationFrame(frame);
    }
  }, []);

  return variant;
}

const stroke = {
  fill: "none",
  stroke: "#CFB27D",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Documents() {
  return (
    <svg viewBox="0 0 640 560" className="h-full w-full">
      <g {...stroke} strokeWidth="1.4">
        {/* stos dokumentów */}
        <g transform="rotate(-8 300 280)">
          <rect x="170" y="90" width="250" height="330" rx="8" />
          <path d="M200 140h150M200 165h190M200 190h170M200 215h190M200 240h120" opacity="0.7" />
        </g>
        <g transform="rotate(4 330 290)">
          <rect x="220" y="110" width="250" height="330" rx="8" />
          <path d="M250 160h120M250 190h190M250 215h180M250 240h190M250 265h150M250 290h190M250 315h100" opacity="0.7" />
          <path d="M250 380c20-14 34 10 52-4s30 8 48-2" />
          <path d="M250 395h110" opacity="0.5" />
        </g>
        {/* pieczęć */}
        <g transform="translate(470 390)">
          <circle r="62" />
          <circle r="50" opacity="0.7" />
          <circle r="22" />
          <path d="M-8 -2l6 6 12-12" />
          <path id="stamp-arc" d="M-38 0a38 38 0 1 1 76 0" fill="none" stroke="none" />
          <text fontSize="11" letterSpacing="4" fill="#CFB27D" stroke="none" fontFamily="sans-serif">
            <textPath href="#stamp-arc" startOffset="50%" textAnchor="middle">E&amp;B PARTNERS</textPath>
          </text>
        </g>
        {/* spinacz */}
        <path d="M300 92v-40a16 16 0 0 1 32 0v70a10 10 0 0 1-20 0v-58" transform="rotate(4 330 290)" />
      </g>
    </svg>
  );
}

function Passport() {
  return (
    <svg viewBox="0 0 640 560" className="h-full w-full">
      <g {...stroke} strokeWidth="1.4">
        {/* siatka mapy */}
        <g opacity="0.35">
          {Array.from({ length: 9 }, (_, i) => (
            <path key={`h${i}`} d={`M20 ${60 + i * 55}H620`} />
          ))}
          {Array.from({ length: 11 }, (_, i) => (
            <path key={`v${i}`} d={`M${40 + i * 58} 30V540`} />
          ))}
        </g>
        {/* trasa */}
        <path d="M60 470C160 420 180 300 290 290S430 180 560 120" strokeDasharray="4 10" />
        <circle cx="60" cy="470" r="6" />
        <circle cx="560" cy="120" r="9" />
        <circle cx="560" cy="120" r="3" fill="#CFB27D" />
        {/* paszport */}
        <g transform="rotate(-10 330 300)">
          <rect x="240" y="150" width="190" height="270" rx="14" fill="#0c3427" />
          <rect x="252" y="162" width="166" height="246" rx="8" opacity="0.6" />
          <circle cx="335" cy="260" r="46" />
          <ellipse cx="335" cy="260" rx="20" ry="46" />
          <path d="M289 260h92M295 238h80M295 282h80" />
          <path d="M290 345h90M305 365h60" />
        </g>
      </g>
    </svg>
  );
}

function Wroclaw() {
  return (
    <svg viewBox="0 0 640 560" className="h-full w-full">
      <g {...stroke} strokeWidth="1.5">
        {/* katedra: dwie wieże */}
        <path d="M40 470V330l14-40 14 40v140M68 470V330l14-40 14 40v140" />
        <path d="M40 330h28M68 330h28M54 290v-18M82 290v-18" />
        {/* kamienice */}
        <path d="M110 470V380l25-30 25 30v90M160 470V395l20-25 20 25v75M200 470V370l30-35 30 35v100" />
        <path d="M122 400h26M122 425h26M172 410h16M172 435h16M215 395h30M215 420h30" opacity="0.7" />
        {/* ratusz */}
        <path d="M270 470V340h150v130" />
        <path d="M270 340l20-40h110l20 40" />
        <path d="M330 300v-70h30v70M330 230l15-45 15 45M345 185v-25" />
        <circle cx="345" cy="255" r="9" />
        <path d="M290 370v60M315 370v60M375 370v60M400 370v60" opacity="0.7" />
        <path d="M285 365c5-12 20-12 25 0M370 365c5-12 20-12 25 0" opacity="0.7" />
        {/* kamienice za ratuszem */}
        <path d="M430 470V385l22-28 22 28v85M474 470V370l28-32 28 32v100M530 470V395l20-22 20 22v75" />
        <path d="M444 405h16M444 430h16M490 390h24M490 415h24M542 410h16" opacity="0.7" />
        {/* Odra */}
        <path d="M20 490c40-8 80 8 120 0s80-8 120 0 80 8 120 0 80-8 120 0 80 8 120 0" opacity="0.7" />
        <path d="M60 515c40-8 80 8 120 0s80-8 120 0 80 8 120 0 80-8 120 0" opacity="0.4" />
      </g>
    </svg>
  );
}

export function HeroBackground({ variant }: { variant: HeroBackgroundVariant }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-[-4%] z-0 hidden w-[52%] max-w-[720px] items-center opacity-[0.38] lg:flex"
    >
      {variant === "dokumenty" ? <Documents /> : null}
      {variant === "paszport" ? <Passport /> : null}
      {variant === "wroclaw" ? <Wroclaw /> : null}
    </div>
  );
}
