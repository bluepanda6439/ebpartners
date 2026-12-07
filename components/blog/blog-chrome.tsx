"use client";

import { createContext, useContext, type PropsWithChildren } from "react";

import { MobileContactBar } from "@/components/layout/mobile-contact-bar";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import type { BlogPostMeta } from "@/lib/blog-format";
import { getHomeCopy } from "@/lib/home-copy";
import { defaultLocale, getSiteCopy, type Locale } from "@/lib/i18n";
import { useLocale } from "@/lib/use-locale";

type BlogLocaleValue = { locale: Locale; setLocale: (locale: Locale) => void };

const BlogLocaleContext = createContext<BlogLocaleValue>({
  locale: defaultLocale,
  setLocale: () => {},
});

/** Język wybrany w nagłówku, dostępny dla treści podstron bloga. */
export function useBlogLocale() {
  return useContext(BlogLocaleContext);
}

/** Nagłówek i stopka podstron bloga oraz wspólny wybór języka. */
export function BlogChrome({
  children,
  latestPost,
}: PropsWithChildren<{ latestPost?: BlogPostMeta }>) {
  const [locale, setLocale] = useLocale();
  const home = getHomeCopy(locale);

  return (
    <BlogLocaleContext.Provider value={{ locale, setLocale }}>
      <div className="min-h-screen bg-background pb-16 text-foreground md:pb-0">
        <SiteHeader
          nav={home.nav}
          languageLabel={getSiteCopy(locale).header.language}
          locale={locale}
          onLocaleChange={setLocale}
          latestPost={latestPost}
          homeHref="/"
          active="blog"
        />
        <main>{children}</main>
        <SiteFooter copy={home.footer} waGreeting={home.contactBar.waGreeting} />
        <MobileContactBar copy={home.contactBar} />
      </div>
    </BlogLocaleContext.Provider>
  );
}
