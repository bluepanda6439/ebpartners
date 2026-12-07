import fs from "node:fs";
import path from "node:path";

import type { BlogPostMeta } from "@/lib/blog-format";

export { formatPostDate, type BlogPostMeta } from "@/lib/blog-format";

export type BlogPost = BlogPostMeta & { body: string; fileName: string };

const blogDir = path.join(process.cwd(), "content", "blog");

function parseFile(fileName: string): BlogPost {
  const raw = fs.readFileSync(path.join(blogDir, fileName), "utf8");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);

  if (!match) {
    throw new Error(`Brak nagłówka (frontmatter) w pliku ${fileName}`);
  }

  const meta: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const separator = line.indexOf(":");
    if (separator > 0) {
      meta[line.slice(0, separator).trim()] = line.slice(separator + 1).trim();
    }
  }

  return {
    // Nazwa pliku: RRRR-MM-DD-adres-wpisu.md (opcjonalnie RRRR-MM-DD-N-adres-wpisu.md,
    // gdy jednego dnia jest kilka wpisów) → adres-wpisu
    slug: fileName.replace(/^\d{4}-\d{2}-\d{2}-(\d+-)?/, "").replace(/\.md$/, ""),
    fileName,
    title: meta.title ?? "",
    date: meta.date ?? "",
    category: meta.category ?? "",
    author: meta.author ?? "",
    excerpt: meta.excerpt ?? "",
    readingMinutes: Number(meta.readingMinutes ?? 3),
    sample: meta.sample === "true",
    body: match[2].trim(),
  };
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(blogDir)) {
    return [];
  }

  return fs
    .readdirSync(blogDir)
    .filter((file) => file.endsWith(".md") && file !== "README.md")
    .map(parseFile)
    .sort(
      (a, b) =>
        b.date.localeCompare(a.date) || a.fileName.localeCompare(b.fileName),
    );
}

export function getPostMetas(): BlogPostMeta[] {
  return getAllPosts().map((post) => {
    const { body: _body, fileName: _fileName, ...meta } = post;
    void _body;
    void _fileName;
    return meta;
  });
}

export function getPost(slug: string): BlogPost | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}
