"use client";

import type { PropsWithChildren } from "react";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import type { BlogPostMeta } from "@/lib/blog-format";
import { getHomeCopy } from "@/lib/home-copy";
import { getSiteCopy } from "@/lib/i18n";
import { useLocale } from "@/lib/use-locale";

/** Nagłówek i stopka podstron bloga. Treść wpisów jest po polsku. */
export function BlogChrome({
  children,
  latestPost,
}: PropsWithChildren<{ latestPost?: BlogPostMeta }>) {
  const [locale, setLocale] = useLocale();
  const home = getHomeCopy(locale);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader
        nav={home.nav}
        languageLabel={getSiteCopy(locale).header.language}
        locale={locale}
        onLocaleChange={setLocale}
        latestPost={latestPost}
        homeHref="/"
        active="blog"
      />
      <main lang="pl">{children}</main>
      <SiteFooter copy={home.footer} homeHref="/" />
    </div>
  );
}
