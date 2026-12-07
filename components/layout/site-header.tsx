"use client";

import Link from "next/link";
import { EbLogo } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { contactEmail, contactPhones } from "@/lib/contact-data";
import type { BlogPostMeta } from "@/lib/blog-format";
import type { HomeCopy } from "@/lib/home-copy";
import type { Locale } from "@/lib/i18n";

type SiteHeaderProps = {
  nav: HomeCopy["nav"];
  languageLabel: string;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  latestPost?: BlogPostMeta;
  /** "" na stronie głównej, "/" na podstronach (kotwice prowadzą wtedy na stronę główną). */
  homeHref?: string;
  active?: "blog";
};

export function SiteHeader({
  nav,
  languageLabel,
  locale,
  onLocaleChange,
  latestPost,
  homeHref = "",
  active,
}: SiteHeaderProps) {
  const links = [
    { href: `${homeHref}#uslugi`, label: nav.services },
    { href: `${homeHref}#firmy`, label: nav.business },
    { href: "/blog/", label: nav.blog, isActive: active === "blog" },
    { href: `${homeHref}#o-firmie`, label: nav.about },
    { href: `${homeHref}#faq`, label: nav.faq },
  ];

  return (
    <>
      <div className="bg-forest-deep text-sm text-white/85">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-2.5 md:px-10">
          {latestPost ? (
            <Link
              href={`/blog/${latestPost.slug}/`}
              className="flex min-w-0 items-center gap-3 transition hover:text-white"
            >
              <span className="shrink-0 rounded-full bg-gold-soft px-2.5 py-0.5 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-forest-deep">
                {nav.newPost}
              </span>
              <span className="truncate">{latestPost.title} →</span>
            </Link>
          ) : (
            <span />
          )}
          <span className="hidden items-center gap-5 md:flex">
            <a href={contactPhones[0].href} className="hover:text-white">
              {contactPhones[0].phone}
            </a>
            <a href={`mailto:${contactEmail}`} className="hover:text-white">
              {contactEmail}
            </a>
          </span>
        </div>
      </div>
      <header className="z-50 md:sticky md:top-0 border-b border-white/10 bg-forest/96 text-white backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-4 md:px-10">
          <a href={homeHref || "#"} aria-label="E&B Partners" className="text-[16px] md:text-[18px]">
            <EbLogo markClassName="h-13 w-auto md:h-16" />
          </a>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] font-medium">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`border-b-2 py-1 transition hover:text-gold-soft ${
                  link.isActive
                    ? "border-gold-soft text-white"
                    : "border-transparent text-white/80"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={`${homeHref}#kontakt`}
              className="rounded-full bg-gold-soft px-5 py-2.5 font-bold text-forest-deep transition hover:bg-white"
            >
              {nav.cta}
            </a>
            <LanguageSwitcher
              locale={locale}
              label={languageLabel}
              onLocaleChange={onLocaleChange}
            />
          </nav>
        </div>
      </header>
    </>
  );
}
