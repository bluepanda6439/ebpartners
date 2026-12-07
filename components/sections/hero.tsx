import Link from "next/link";
import { Container } from "@/components/layout/container";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { formatPostDate, type BlogPostMeta } from "@/lib/blog-format";
import type { HomeCopy } from "@/lib/home-copy";

type HeroSectionProps = {
  copy: HomeCopy["hero"];
  latestPost?: BlogPostMeta;
};

export function HeroSection({ copy, latestPost }: HeroSectionProps) {
  return (
    <section className="section-fade relative isolate overflow-hidden bg-forest pb-20 pt-16 text-white md:pb-24 md:pt-20">
      <div className="glow-orb -right-24 top-10 bg-gold/30" />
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

        <div className="flex flex-col gap-4">
          {latestPost ? (
            <Link
              href={`/blog/${latestPost.slug}/`}
              className="group flex flex-col gap-4 rounded-3xl bg-background p-7 text-foreground shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)] transition hover:-translate-y-1"
            >
              <span className="flex items-center justify-between text-[13px]">
                <span className="font-bold uppercase tracking-[0.16em] text-gold-ink">
                  {copy.latestPost}
                </span>
                <span className="text-muted">{formatPostDate(latestPost.date)}</span>
              </span>
              <span className="font-serif text-2xl leading-snug">
                {latestPost.title}
              </span>
              <span className="text-[15px] leading-7 text-muted">
                {latestPost.excerpt}
              </span>
              <span className="inline-flex items-center gap-2 font-bold text-forest group-hover:text-gold-ink">
                {copy.readPost} <ArrowIcon />
              </span>
            </Link>
          ) : null}
          <figure className="flex items-center gap-4 rounded-2xl border border-white/14 bg-white/6 px-6 py-5">
            <span
              aria-hidden="true"
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold-soft font-serif text-2xl text-forest-deep"
            >
              “
            </span>
            <blockquote className="text-[15px] leading-6 text-white/88">
              {copy.quote}{" "}
              <figcaption className="inline text-gold-soft">
                {copy.quoteSource}
              </figcaption>
            </blockquote>
          </figure>
        </div>
      </Container>
    </section>
  );
}
