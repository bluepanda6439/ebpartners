import { defaultLocale, type Locale } from "@/lib/i18n";

/** Treść wpisu w jednym języku (nagłówek pliku .md). */
export type BlogPostText = {
  title: string;
  category: string;
  author: string;
  excerpt: string;
  readingMinutes: number;
};

export type BlogPostMeta = {
  slug: string;
  date: string;
  /** Przykładowy wpis do weryfikacji przed publikacją. */
  sample: boolean;
  /** Wersje językowe wpisu. Polska jest zawsze, pozostałe gdy są przetłumaczone. */
  texts: Partial<Record<Locale, BlogPostText>>;
};

/** Język źródłowy wpisów: pliki w content/blog/ są po polsku. */
export const sourceLocale: Locale = "pl";

/**
 * Wybiera wersję wpisu dla języka: wybrany → angielski → polski.
 * `locale` w wyniku to język wersji, którą faktycznie pokazujemy.
 */
export function pickLocale<T>(
  versions: Partial<Record<Locale, T>>,
  locale: Locale,
): Locale {
  if (versions[locale]) {
    return locale;
  }
  if (versions[defaultLocale]) {
    return defaultLocale;
  }
  return sourceLocale;
}

export function pickText(post: BlogPostMeta, locale: Locale) {
  const shown = pickLocale(post.texts, locale);
  return { ...(post.texts[shown] as BlogPostText), locale: shown };
}

/** Intl nie zna wszystkich naszych języków (np. shona), wtedy daty po angielsku. */
const dateLocales: Record<Locale, string> = {
  en: "en-GB",
  pl: "pl-PL",
  uk: "uk-UA",
  ru: "ru-RU",
  es: "es-ES",
  sn: "en-GB",
  tr: "tr-TR",
};

export function formatPostDate(date: string, locale: Locale = sourceLocale) {
  const [year, month, day] = date.split("-").map(Number);
  if (!year || !month || !day) {
    return date;
  }
  return new Intl.DateTimeFormat(dateLocales[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
