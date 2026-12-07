import { Container } from "@/components/layout/container";
import { whatsappLink } from "@/lib/contact-data";
import type { HomeCopy, ServiceItem } from "@/lib/home-copy";

function NewBadge({ label, dark = false }: { label: string; dark?: boolean }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] ${
        dark ? "bg-gold-soft text-forest-deep" : "bg-[#fbf3e2] text-gold-ink"
      }`}
    >
      {label}
    </span>
  );
}

function AskLink({
  label,
  href,
  dark = false,
}: {
  label: string;
  href: string;
  dark?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-bold transition ${
        dark ? "text-gold-soft hover:text-white" : "text-forest hover:text-gold-ink"
      }`}
    >
      {label} →
    </a>
  );
}

function ServiceCard({
  item,
  index,
  badge,
  askLabel,
  askHref,
}: {
  item: ServiceItem;
  index: number;
  badge: string;
  askLabel: string;
  askHref: string;
}) {
  return (
    <article className="reveal-on-scroll flex flex-col gap-3 rounded-2xl border border-border bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_18px_52px_-36px_rgba(12,52,39,0.5)]">
      <div className="flex items-center justify-between gap-3">
        <span className="font-serif text-[15px] text-gold-ink">
          {String(index + 1).padStart(2, "0")}
        </span>
        {item.isNew ? <NewBadge label={badge} /> : null}
      </div>
      <h3 className="text-[1.2rem] font-bold leading-snug text-forest">
        {item.title}
      </h3>
      <p className="text-[15px] leading-7 text-muted">{item.description}</p>
      <AskLink label={askLabel} href={askHref} />
    </article>
  );
}

export function ServicesSection({
  copy,
  waPrefix,
}: {
  copy: HomeCopy["services"];
  waPrefix: string;
}) {
  return (
    <section id="uslugi" className="pb-10 pt-20 md:pt-28">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-gold-ink">
              {copy.eyebrow}
            </p>
            <h2 className="font-serif text-4xl font-medium leading-tight md:text-5xl">
              {copy.title}
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-muted">{copy.intro}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {copy.items.map((item, index) => (
            <ServiceCard
              key={item.title}
              item={item}
              index={index}
              badge={copy.newBadge}
              askLabel={copy.askCta}
              askHref={whatsappLink(`${waPrefix}${item.title}`)}
            />
          ))}
        </div>
        <p className="max-w-3xl text-sm leading-6 text-muted">{copy.scopeNote}</p>
      </Container>
    </section>
  );
}

export function BusinessSection({
  copy,
  badge,
  askLabel,
  waPrefix,
}: {
  copy: HomeCopy["business"];
  badge: string;
  askLabel: string;
  waPrefix: string;
}) {
  return (
    <section id="firmy" className="pb-20 pt-10 md:pb-28">
      <Container>
        <div className="grid gap-10 rounded-[2rem] bg-forest p-8 text-white md:p-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col gap-5">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-gold-soft">
              {copy.eyebrow}
            </p>
            <h2 className="font-serif text-4xl font-medium leading-tight md:text-[2.75rem]">
              {copy.title}
            </h2>
            <p className="text-base leading-7 text-white/80">{copy.body}</p>
            <a
              href="#kontakt"
              className="self-start rounded-full bg-gold-soft px-6 py-3.5 font-bold text-forest-deep transition hover:bg-white"
            >
              {copy.cta} →
            </a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {copy.items.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-2 rounded-2xl border border-white/14 bg-white/6 p-5"
              >
                {item.isNew ? (
                  <span className="self-start">
                    <NewBadge label={badge} dark />
                  </span>
                ) : null}
                <h3 className="text-[1.05rem] font-bold">{item.title}</h3>
                <p className="text-sm leading-6 text-white/75">{item.description}</p>
                <AskLink
                  label={askLabel}
                  href={whatsappLink(`${waPrefix}${item.title}`)}
                  dark
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function StepsSection({ copy }: { copy: HomeCopy["steps"] }) {
  return (
    <section className="pb-20 md:pb-28">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-gold-ink">
            {copy.eyebrow}
          </p>
          <h2 className="font-serif text-4xl font-medium leading-tight md:text-5xl">
            {copy.title}
          </h2>
        </div>
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {copy.items.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col gap-3 border-t-2 border-forest pt-5"
            >
              <span className="font-serif text-4xl leading-none text-gold-ink">
                {index + 1}
              </span>
              <h3 className="text-lg font-bold">{step.title}</h3>
              <p className="text-[15px] leading-7 text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
