import { useId } from "react";

type MarkColors = {
  letters?: string;
  gold?: string;
};

type EbMarkProps = MarkColors & {
  className?: string;
  title?: string;
};

/**
 * Znak E&B Partners: połowa tarczy, połowa globusa i wspólna kreska liter E|B.
 * Narysowany jako wektor, żeby był ostry w każdym rozmiarze.
 */
export function EbMark({
  className = "",
  letters = "#FFFFFF",
  gold = "#C9A45C",
  title,
}: EbMarkProps) {
  const maskId = `eb-mark-${useId().replace(/:/g, "")}`;

  return (
    <svg
      viewBox="40 32 132 146"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <mask
          id={maskId}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="200"
          height="200"
        >
          <rect width="200" height="200" fill="#fff" />
          <path
            d="M102,98 H121 A15.5,15.5 0 0 1 121,129 H125 A17.5,17.5 0 0 1 125,164 H102 Z"
            fill="#000"
            stroke="#000"
            strokeWidth="14"
            strokeLinejoin="round"
          />
          <path d="M102,38 V91" stroke="#000" strokeWidth="14" />
        </mask>
      </defs>
      <g fill="none" stroke={gold}>
        <path
          d="M102,36 L46,57 V110 C46,140 66,159 100,173"
          strokeWidth="4.2"
        />
        <g strokeWidth="1.7" mask={`url(#${maskId})`}>
          <path d="M102,42 A64,64 0 0 1 141,158" />
          <path d="M102,42 A26,64 0 0 1 102,170" />
          <path d="M102,42 A46,64 0 0 1 102,170" />
          <path d="M105,70 H156" />
          <path d="M105,106 H166" />
          <path d="M105,142 H160" />
        </g>
      </g>
      <g fill="none" stroke={letters} strokeWidth="6.5">
        <path d="M102,38 V91" />
        <path d="M102,98 H121 A15.5,15.5 0 0 1 121,129 H102 M121,129 H125 A17.5,17.5 0 0 1 125,164 H102 V98" />
        <path d="M94,70 H64 V121 A9,9 0 0 0 73,130 H94 M64,100 H94" />
      </g>
    </svg>
  );
}

type EbLogoProps = MarkColors & {
  className?: string;
  markClassName?: string;
  textColor?: string;
};

/** Pełne logo: znak + napis „E&B / PARTNERS”. */
export function EbLogo({
  className = "",
  markClassName = "h-12 w-auto",
  letters,
  gold = "#C9A45C",
  textColor = "#FFFFFF",
}: EbLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <EbMark className={markClassName} letters={letters} gold={gold} />
      <span
        className="flex flex-col items-center gap-1 font-brand leading-none"
        style={{ color: textColor }}
      >
        <span className="text-[1.55em] font-normal tracking-[0.06em]">
          E&amp;B
        </span>
        <span className="h-px w-[2.4em]" style={{ background: gold }} />
        <span className="mr-[-0.42em] text-[0.62em] font-medium tracking-[0.42em]">
          PARTNERS
        </span>
      </span>
    </span>
  );
}
