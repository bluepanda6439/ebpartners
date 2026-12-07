"use client";

import { startTransition, useState } from "react";

import { BackToTop } from "@/components/layout/back-to-top";
import { MobileContactBar } from "@/components/layout/mobile-contact-bar";
import { SmoothAnchorScroll } from "@/components/layout/smooth-anchor-scroll";
import { SiteHeader } from "@/components/layout/site-header";
import { AboutSection } from "@/components/sections/about";
import { BlogTeaserSection } from "@/components/sections/blog-teaser";
import { FaqSection } from "@/components/sections/faq";
import { FinalCtaSection } from "@/components/sections/final-cta";
import { HeroSection } from "@/components/sections/hero";
import {
  BusinessSection,
  ServicesSection,
  StepsSection,
} from "@/components/sections/services";
import { SiteFooter } from "@/components/sections/site-footer";
import { TestimonialsSection } from "@/components/sections/testimonials";
import type { BlogPostMeta } from "@/lib/blog-format";
import { getHomeCopy } from "@/lib/home-copy";
import { getSiteCopy } from "@/lib/i18n";
import type { AudienceKey } from "@/lib/site-data";
import { useLocale } from "@/lib/use-locale";

export function SiteShell({ posts }: { posts: BlogPostMeta[] }) {
  const [locale, setLocale] = useLocale();
  const [faqAudience, setFaqAudience] = useState<AudienceKey>("individual");
  const copy = getSiteCopy(locale);
  const home = getHomeCopy(locale);
  const latestPost = posts[0];

  return (
    <div className="min-h-screen bg-background pb-16 text-foreground md:pb-0">
      <SiteHeader
        nav={home.nav}
        languageLabel={copy.header.language}
        locale={locale}
        onLocaleChange={setLocale}
        latestPost={latestPost}
      />
      <main>
        <HeroSection copy={home.hero} latestPost={latestPost} />
        <ServicesSection copy={home.services} waPrefix={home.contactBar.waAboutService} />
        <BusinessSection
          copy={home.business}
          badge={home.services.newBadge}
          askLabel={home.services.askCta}
          waPrefix={home.contactBar.waAboutService}
        />
        <StepsSection copy={home.steps} />
        <BlogTeaserSection copy={home.blog} posts={posts} showLanguageNote={locale !== "pl"} />
        <TestimonialsSection locale={locale} />
        <AboutSection copy={copy.about} />
        <FaqSection
          audience={faqAudience}
          copy={copy.faq}
          switchLabels={home.faqSwitch}
          onAudienceChange={(next) => startTransition(() => setFaqAudience(next))}
        />
        <FinalCtaSection
          copy={copy.contact}
          formStatus={home.form}
          waGreeting={home.contactBar.waGreeting}
        />
      </main>
      <SmoothAnchorScroll />
      <BackToTop />
      <SiteFooter copy={home.footer} waGreeting={home.contactBar.waGreeting} />
      <MobileContactBar copy={home.contactBar} />
    </div>
  );
}
