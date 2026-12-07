"use client";

import Link from "next/link";

import { useBlogLocale } from "@/components/blog/blog-chrome";
import { PostCard } from "@/components/blog/post-card";
import { Container } from "@/components/layout/container";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { blogCopy } from "@/lib/blog-copy";
import { formatPostDate, pickText, type BlogPostMeta } from "@/lib/blog-format";

export function BlogIndex({ posts }: { posts: BlogPostMeta[] }) {
  const { locale } = useBlogLocale();
  const copy = blogCopy[locale];
  const [featured, ...rest] = posts;
  const featuredText = featured ? pickText(featured, locale) : undefined;

  return (
    <>
      <section className="bg-forest pb-16 pt-14 text-white md:pb-20 md:pt-16">
        <Container className="flex flex-col gap-5">
          <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-gold-soft">
            {copy.eyebrow}
          </p>
          <h1 className="max-w-3xl font-serif text-4xl font-medium leading-[1.08] md:text-6xl">
            {copy.title}
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-white/82">{copy.intro}</p>
        </Container>
      </section>

      <section className="py-14 md:py-20">
        <Container className="flex flex-col gap-5">
          {featured && featuredText ? (
            <Link
              href={`/blog/${featured.slug}/`}
              lang={featuredText.locale}
              className="group grid overflow-hidden rounded-[1.75rem] border border-border bg-surface md:grid-cols-[0.9fr_1.1fr]"
            >
              <div className="flex min-h-64 flex-col justify-between gap-6 bg-forest-soft p-8">
                <span className="self-start rounded-full bg-forest px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-white">
                  {copy.featured}
                </span>
                <span className="font-serif text-7xl leading-none text-forest md:text-8xl">
                  {featured.date.slice(8, 10)}.{featured.date.slice(5, 7)}
                </span>
              </div>
              <div className="flex flex-col justify-center gap-4 p-8 md:p-10">
                <span className="flex flex-wrap items-center gap-3 text-[13px]">
                  <span className="rounded-full bg-forest-soft px-3 py-1 font-bold text-forest">
                    {featuredText.category}
                  </span>
                  <span className="text-muted">
                    {formatPostDate(featured.date, locale)} · {featuredText.readingMinutes}{" "}
                    {copy.minRead}
                  </span>
                </span>
                <span className="font-serif text-3xl leading-tight md:text-4xl">
                  {featuredText.title}
                </span>
                <span className="text-base leading-7 text-muted">{featuredText.excerpt}</span>
                <span className="inline-flex items-center gap-2 font-bold text-forest group-hover:text-gold-ink">
                  {copy.readPost} <ArrowIcon />
                </span>
              </div>
            </Link>
          ) : (
            <p className="text-muted">{copy.empty}</p>
          )}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <PostCard key={post.slug} post={post} locale={locale} readLabel={copy.read} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
