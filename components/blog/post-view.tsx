"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import { useBlogLocale } from "@/components/blog/blog-chrome";
import { SampleNote } from "@/components/blog/sample-note";
import { blogCopy } from "@/lib/blog-copy";
import { formatPostDate, pickLocale, pickText, type BlogPostMeta } from "@/lib/blog-format";
import { languageOptions, type Locale } from "@/lib/i18n";

/** Wpis w wybranym języku. Treść każdej wersji jest wyrenderowana na serwerze. */
export function PostView({
  post,
  bodies,
}: {
  post: BlogPostMeta;
  bodies: Partial<Record<Locale, ReactNode>>;
}) {
  const { locale, setLocale } = useBlogLocale();
  const copy = blogCopy[locale];
  const shown = pickLocale(bodies, locale);
  const text = pickText(post, shown);
  const available = languageOptions.filter((option) => bodies[option.code]);

  return (
    <article className="bg-surface pb-24 pt-12 md:pt-16">
      <div className="mx-auto flex max-w-3xl flex-col gap-6 px-6">
        <Link href="/blog/" className="text-sm font-semibold text-forest hover:text-gold-ink">
          ← Blog / <span lang={shown}>{text.category}</span>
        </Link>
        {available.length > 1 ? (
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="mr-1 font-semibold text-muted">{copy.readIn}:</span>
            {available.map((option) => {
              const isActive = option.code === shown;
              return (
                <button
                  key={option.code}
                  type="button"
                  lang={option.code}
                  aria-pressed={isActive}
                  title={option.label}
                  onClick={() => setLocale(option.code)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-semibold transition ${
                    isActive
                      ? "border-forest bg-forest text-white"
                      : "border-border text-forest hover:border-gold hover:text-gold-ink"
                  }`}
                >
                  <span aria-hidden="true">{option.flag}</span>
                  {option.shortLabel}
                </button>
              );
            })}
          </div>
        ) : null}
        {shown !== locale ? (
          <p className="rounded-xl bg-forest-soft px-4 py-3 text-sm leading-6 text-forest">
            {copy.notTranslated}
          </p>
        ) : null}
        <div lang={shown} className="flex flex-col gap-6">
          <h1 className="font-serif text-4xl font-medium leading-[1.1] md:text-5xl">
            {text.title}
          </h1>
          <div className="flex flex-wrap items-center gap-3 border-b border-border pb-5 text-sm text-muted">
            <span
              aria-hidden="true"
              className="flex size-9 items-center justify-center rounded-lg bg-forest font-serif text-gold-soft"
            >
              {text.author.slice(0, 1)}
            </span>
            <span>
              <b className="text-foreground">{text.author}</b> ·{" "}
              {formatPostDate(post.date, shown)} · {text.readingMinutes}{" "}
              {blogCopy[shown].minRead}
            </span>
          </div>
          {post.sample ? <SampleNote text={blogCopy[shown].sampleNote} /> : null}
          {bodies[shown]}
          <p className="border-t border-border pt-4 text-[13px] leading-6 text-muted">
            {blogCopy[shown].disclaimer}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-forest p-7 text-white">
          <div>
            <p className="font-serif text-2xl">{copy.ctaTitle}</p>
            <p className="mt-1 text-[15px] text-white/80">{copy.ctaBody}</p>
          </div>
          <Link
            href="/#kontakt"
            className="rounded-full bg-gold-soft px-6 py-3.5 font-bold text-forest-deep transition hover:bg-white"
          >
            {copy.ctaButton}
          </Link>
        </div>
      </div>
    </article>
  );
}
