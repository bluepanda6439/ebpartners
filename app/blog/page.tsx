import Link from "next/link";
import type { Metadata } from "next";

import { BlogChrome } from "@/components/blog/blog-chrome";
import { PostCard } from "@/components/blog/post-card";
import { Container } from "@/components/layout/container";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { formatPostDate, getPostMetas } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | EB Partners",
  description:
    "Aktualności o zmianach w urzędach i procedurach dla cudzoziemców i pracodawców w Polsce.",
};

export default function BlogPage() {
  const posts = getPostMetas();
  const [featured, ...rest] = posts;

  return (
    <BlogChrome latestPost={featured}>
      <section className="bg-forest pb-16 pt-14 text-white md:pb-20 md:pt-16">
        <Container className="flex flex-col gap-5">
          <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-gold-soft">
            Blog E&amp;B Partners
          </p>
          <h1 className="max-w-3xl font-serif text-4xl font-medium leading-[1.08] md:text-6xl">
            Zmiany w urzędach i procedurach dla cudzoziemców i pracodawców.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-white/82">
            Co się zmieniło, kogo to dotyczy i co przygotować. Krótko i ze
            źródłami.
          </p>
        </Container>
      </section>

      <section className="py-14 md:py-20">
        <Container className="flex flex-col gap-5">
          {featured ? (
            <Link
              href={`/blog/${featured.slug}/`}
              className="group grid overflow-hidden rounded-[1.75rem] border border-border bg-surface md:grid-cols-[0.9fr_1.1fr]"
            >
              <div className="flex min-h-64 flex-col justify-between gap-6 bg-forest-soft p-8">
                <span className="self-start rounded-full bg-forest px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-white">
                  Wpis tygodnia
                </span>
                <span className="font-serif text-7xl leading-none text-forest md:text-8xl">
                  {featured.date.slice(8, 10)}.{featured.date.slice(5, 7)}
                </span>
              </div>
              <div className="flex flex-col justify-center gap-4 p-8 md:p-10">
                <span className="flex flex-wrap items-center gap-3 text-[13px]">
                  <span className="rounded-full bg-forest-soft px-3 py-1 font-bold text-forest">
                    {featured.category}
                  </span>
                  <span className="text-muted">
                    {formatPostDate(featured.date)} · {featured.readingMinutes} min
                    czytania
                  </span>
                </span>
                <span className="font-serif text-3xl leading-tight md:text-4xl">
                  {featured.title}
                </span>
                <span className="text-base leading-7 text-muted">
                  {featured.excerpt}
                </span>
                <span className="inline-flex items-center gap-2 font-bold text-forest group-hover:text-gold-ink">
                  Czytaj wpis <ArrowIcon />
                </span>
              </div>
            </Link>
          ) : (
            <p className="text-muted">Pierwszy wpis już wkrótce.</p>
          )}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <PostCard key={post.slug} post={post} readLabel="Czytaj" />
            ))}
          </div>
        </Container>
      </section>
    </BlogChrome>
  );
}
