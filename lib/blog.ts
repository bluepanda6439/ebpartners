import fs from "node:fs";
import path from "node:path";

import {
  sourceLocale,
  type BlogPostMeta,
  type BlogPostText,
} from "@/lib/blog-format";
import { languageOptions, type Locale } from "@/lib/i18n";

export {
  formatPostDate,
  pickLocale,
  pickText,
  type BlogPostMeta,
  type BlogPostText,
} from "@/lib/blog-format";

export type BlogPost = BlogPostMeta & {
  /** Treść Markdown w każdym dostępnym języku. */
  bodies: Partial<Record<Locale, string>>;
  fileName: string;
};

const blogDir = path.join(process.cwd(), "content", "blog");

type ParsedFile = {
  meta: Record<string, string>;
  body: string;
};

function parseFile(filePath: string): ParsedFile {
  const raw = fs.readFileSync(filePath, "utf8");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);

  if (!match) {
    throw new Error(`Brak nagłówka (frontmatter) w pliku ${filePath}`);
  }

  const meta: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const separator = line.indexOf(":");
    if (separator > 0) {
      meta[line.slice(0, separator).trim()] = line.slice(separator + 1).trim();
    }
  }

  return { meta, body: match[2].trim() };
}

function toText(meta: Record<string, string>, fallback?: BlogPostText): BlogPostText {
  return {
    title: meta.title ?? fallback?.title ?? "",
    category: meta.category ?? fallback?.category ?? "",
    author: meta.author ?? fallback?.author ?? "",
    excerpt: meta.excerpt ?? fallback?.excerpt ?? "",
    readingMinutes: Number(meta.readingMinutes ?? fallback?.readingMinutes ?? 3),
  };
}

function readPost(fileName: string): BlogPost {
  const source = parseFile(path.join(blogDir, fileName));
  const sourceText = toText(source.meta);
  const texts: BlogPost["texts"] = { [sourceLocale]: sourceText };
  const bodies: BlogPost["bodies"] = { [sourceLocale]: source.body };

  // Tłumaczenia: content/blog/<kod-języka>/<ta sama nazwa pliku>.md
  for (const { code } of languageOptions) {
    if (code === sourceLocale) {
      continue;
    }
    const translationPath = path.join(blogDir, code, fileName);
    if (fs.existsSync(translationPath)) {
      const translation = parseFile(translationPath);
      texts[code] = toText(translation.meta, sourceText);
      bodies[code] = translation.body;
    }
  }

  return {
    // Nazwa pliku: RRRR-MM-DD-adres-wpisu.md (opcjonalnie RRRR-MM-DD-N-adres-wpisu.md,
    // gdy jednego dnia jest kilka wpisów) → adres-wpisu
    slug: fileName.replace(/^\d{4}-\d{2}-\d{2}-(\d+-)?/, "").replace(/\.md$/, ""),
    fileName,
    date: source.meta.date ?? "",
    sample: source.meta.sample === "true",
    texts,
    bodies,
  };
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(blogDir)) {
    return [];
  }

  return fs
    .readdirSync(blogDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md") && entry.name !== "README.md")
    .map((entry) => readPost(entry.name))
    .sort(
      (a, b) =>
        b.date.localeCompare(a.date) || a.fileName.localeCompare(b.fileName),
    );
}

export function getPostMetas(): BlogPostMeta[] {
  return getAllPosts().map(({ slug, date, sample, texts }) => ({
    slug,
    date,
    sample,
    texts,
  }));
}

export function getPost(slug: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}
