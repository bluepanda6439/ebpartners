"use client";

import Link from "next/link";
import { useState } from "react";
import { EbLogo } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { contactEmail, contactPhones } from "@/lib/contact-data";
import { pickText, type BlogPostMeta } from "@/lib/blog-format";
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
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const links = [
    { href: `${homeHref}#uslugi`, label: nav.services },
    { href: `${homeHref}#firmy`, label: nav.business },
    { href: "/blog/", label: nav.blog, isActive: active === "blog" },
    { href: `${homeHref}#o-firmie`, label: nav.about },
    { href: `${homeHref}#faq`, label: nav.faq },
  ];

  return (
    <>
      <div className="hidden bg-forest-deep text-sm text-white/85 md:block">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-2.5 md:px-10">
          {latestPost ? (
            <Link
              href={`/blog/${latestPost.slug}/`}
              className="flex min-w-0 items-center gap-3 transition hover:text-white"
            >
              <span className="shrink-0 rounded-full bg-gold-soft px-2.5 py-0.5 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-forest-deep">
                {nav.newPost}
              </span>
              <span className="truncate" lang={pickText(latestPost, locale).locale}>
                {pickText(latestPost, locale).title} →
              </span>
            </Link>
          ) : (
            <span />
          )}
          <span className="hidden items-center gap-6 text-[15px] font-semibold tracking-[0.01em] text-gold-soft md:flex">
            <a href={contactPhones[0].href} className="transition hover:text-white">
              {contactPhones[0].phone}
            </a>
            <a href={`mailto:${contactEmail}`} className="transition hover:text-white">
              {contactEmail}
            </a>
          </span>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b border-gold-soft/70 bg-forest/96 text-white backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-2.5 md:gap-5 md:px-10 md:py-4">
          <a href={homeHref || "#"} aria-label="E&B Partners" className="flex shrink-0 text-[16px] md:text-[22px]">
            <EbLogo markClassName="h-12 w-auto md:h-20" />
          </a>
          <nav
            id="main-menu"
            className={`${
              isMenuOpen ? "flex" : "hidden"
            } absolute inset-x-0 top-full flex-col gap-1 border-b border-white/10 bg-forest px-5 pb-5 pt-2 text-base font-medium md:static md:ml-auto md:flex md:flex-row md:flex-wrap md:items-center md:gap-x-6 md:gap-y-2 md:border-0 md:bg-transparent md:p-0 md:text-[15px]`}
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`border-b-2 py-2 transition hover:text-gold-soft md:py-1 ${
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
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 self-start rounded-full bg-gold-soft px-5 py-2.5 font-bold text-forest-deep transition hover:bg-white md:mt-0"
            >
              {nav.cta}
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <LanguageSwitcher
              locale={locale}
              label={languageLabel}
              onLocaleChange={onLocaleChange}
            />
            <button
              type="button"
              aria-expanded={isMenuOpen}
              aria-controls="main-menu"
              aria-label={isMenuOpen ? nav.closeMenu : nav.menu}
              onClick={() => setIsMenuOpen((open) => !open)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 md:hidden"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {isMenuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
