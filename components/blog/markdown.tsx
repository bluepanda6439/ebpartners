import type { ReactNode } from "react";

/**
 * Prosty renderer Markdown dla wpisów bloga (bez dodatkowych zależności).
 * Obsługuje: ## i ### nagłówki, akapity, listy (- oraz 1.), cytat (>) jako ramkę
 * „W skrócie”, **pogrubienie** i [linki](https://...).
 */
function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /\*\*(.+?)\*\*|\[(.+?)\]\((https?:\/\/[^\s)]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let index = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    if (match[1]) {
      nodes.push(
        <strong key={`${keyPrefix}-${index}`} className="font-semibold text-foreground">
          {match[1]}
        </strong>,
      );
    } else {
      nodes.push(
        <a
          key={`${keyPrefix}-${index}`}
          href={match[3]}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-forest underline decoration-gold/60 underline-offset-4 hover:text-gold-ink"
        >
          {match[2]}
        </a>,
      );
    }
    lastIndex = pattern.lastIndex;
    index += 1;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function renderList(lines: string[], ordered: boolean, key: string) {
  const items = lines.map((line, i) => (
    <li key={`${key}-${i}`}>
      {renderInline(line.replace(/^(\d+\.|-)\s+/, ""), `${key}-${i}`)}
    </li>
  ));
  const className = "space-y-2 pl-6 text-[1.0625rem] leading-8 text-[#2b2a27]";
  return ordered ? (
    <ol key={key} className={`list-decimal ${className}`}>{items}</ol>
  ) : (
    <ul key={key} className={`list-disc ${className}`}>{items}</ul>
  );
}

export function Markdown({ source }: { source: string }) {
  const blocks = source.split(/\n{2,}/);

  return (
    <div className="space-y-6">
      {blocks.map((block, blockIndex) => {
        const key = `b${blockIndex}`;
        const lines = block.split("\n");

        if (block.startsWith("### ")) {
          return (
            <h3 key={key} className="pt-2 font-serif text-2xl leading-snug">
              {renderInline(block.slice(4), key)}
            </h3>
          );
        }
        if (block.startsWith("## ")) {
          return (
            <h2 key={key} className="pt-4 font-serif text-3xl leading-tight">
              {renderInline(block.slice(3), key)}
            </h2>
          );
        }
        if (lines.every((line) => line.startsWith(">"))) {
          const inner = lines.map((line) => line.replace(/^>\s?/, ""));
          const [heading, ...rest] = inner;
          const listLines = rest.filter((line) => line.startsWith("- "));
          return (
            <aside key={key} className="rounded-2xl bg-forest-soft px-6 py-6 md:px-8">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-forest">
                {heading.replace(/\*\*/g, "")}
              </p>
              {renderList(listLines, false, `${key}-list`)}
            </aside>
          );
        }
        if (lines.every((line) => line.startsWith("- "))) {
          return renderList(lines, false, key);
        }
        if (lines.every((line) => /^\d+\.\s/.test(line))) {
          return renderList(lines, true, key);
        }
        return (
          <p key={key} className="text-[1.0625rem] leading-8 text-[#2b2a27]">
            {renderInline(lines.join(" "), key)}
          </p>
        );
      })}
    </div>
  );
}
