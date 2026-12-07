"use client";

import { startTransition, useEffect, useState } from "react";

import { defaultLocale, languageOptions, type Locale } from "@/lib/i18n";

const localeStorageKey = "ebpartners:locale";

function isLocale(value: string | null): value is Locale {
  return languageOptions.some((option) => option.code === value);
}

/** Wybrany język, zapamiętany w przeglądarce (wspólny dla strony głównej i bloga). */
export function useLocale(initial: Locale = defaultLocale) {
  const [locale, setLocale] = useState<Locale>(initial);
  // Zapisujemy wybór dopiero po odczytaniu zapamiętanego języka,
  // inaczej domyślny język nadpisałby zapisany wybór.
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    const storedLocale = window.localStorage.getItem(localeStorageKey);
    const frame = window.requestAnimationFrame(() => {
      startTransition(() => {
        if (isLocale(storedLocale)) {
          setLocale(storedLocale);
        }
        setHasLoaded(true);
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!hasLoaded) {
      return;
    }
    document.documentElement.lang = locale;
    window.localStorage.setItem(localeStorageKey, locale);
  }, [locale, hasLoaded]);

  return [locale, setLocale] as const;
}
