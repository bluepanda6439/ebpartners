import { Container } from "@/components/layout/container";
import Image from "next/image";
import { assetPath } from "@/lib/asset-path";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import type { HomeCopy } from "@/lib/home-copy";

type HeroSectionProps = {
  copy: HomeCopy["hero"];
};

export function HeroSection({ copy }: HeroSectionProps) {
  return (
    <section className="section-fade relative isolate overflow-hidden bg-forest pb-20 pt-16 text-white md:pb-24 md:pt-20">
      <div className="glow-orb -right-24 top-10 bg-gold/30" />
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image
          src={assetPath("/images/hero-justice-balance-bg.jpg")}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-scale-x-100 object-cover opacity-90"
          style={{ objectPosition: "30% 22%" }}
        />
        <div className="absolute inset-0 bg-forest/55 mix-blend-multiply" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-forest)_0%,color-mix(in_srgb,var(--color-forest)_92%,transparent)_38%,color-mix(in_srgb,var(--color-forest)_45%,transparent)_70%,color-mix(in_srgb,var(--color-forest)_25%,transparent)_100%)]" />
        <div className="absolute inset-0 bg-forest/50 md:hidden" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-forest to-transparent" />
      </div>
      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="flex flex-col gap-7">
          <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-gold-soft">
            {copy.eyebrow}
          </p>
          <h1 className="font-serif text-[2.6rem] font-medium leading-[1.05] tracking-[-0.02em] md:text-[4rem]">
            {copy.titleStart}
            <em className="text-gold-soft">{copy.titleAccent}</em>
            {copy.titleEnd}
          </h1>
          <p className="max-w-xl text-lg leading-8 text-white/84">{copy.body}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#uslugi"
              className="inline-flex items-center gap-2 rounded-full bg-gold-soft px-6 py-4 font-bold text-forest-deep transition hover:bg-white"
            >
              {copy.individualCta} <ArrowIcon />
            </a>
            <a
              href="#firmy"
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-white/50 px-6 py-4 font-bold text-white transition hover:border-gold-soft hover:text-gold-soft"
            >
              {copy.businessCta} <ArrowIcon />
            </a>
          </div>
          <dl className="flex flex-wrap gap-x-10 gap-y-4 border-t border-white/15 pt-5 text-sm text-white/78">
            {copy.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-serif text-3xl text-white">
                    {stat.value}
                  </span>
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

      </Container>
    </section>
  );
}
