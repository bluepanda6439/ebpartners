import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogChrome } from "@/components/blog/blog-chrome";
import { Markdown } from "@/components/blog/markdown";
import { SampleNote } from "@/components/blog/sample-note";
import { formatPostDate, getAllPosts, getPost, getPostMetas } from "@/lib/blog";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  return post
    ? { title: `${post.title} | EB Partners`, description: post.excerpt }
    : {};
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <BlogChrome latestPost={getPostMetas()[0]}>
      <article className="bg-surface pb-24 pt-12 md:pt-16">
        <div className="mx-auto flex max-w-3xl flex-col gap-6 px-6">
          <Link href="/blog/" className="text-sm font-semibold text-forest hover:text-gold-ink">
            ← Blog / {post.category}
          </Link>
          <h1 className="font-serif text-4xl font-medium leading-[1.1] md:text-5xl">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-3 border-b border-border pb-5 text-sm text-muted">
            <span
              aria-hidden="true"
              className="flex size-9 items-center justify-center rounded-lg bg-forest font-serif text-gold-soft"
            >
              {post.author.slice(0, 1)}
            </span>
            <span>
              <b className="text-foreground">{post.author}</b> ·{" "}
              {formatPostDate(post.date)} · {post.readingMinutes} min czytania
            </span>
          </div>
          {post.sample ? <SampleNote /> : null}
          <Markdown source={post.body} />
          <p className="border-t border-border pt-4 text-[13px] leading-6 text-muted">
            Wpis ma charakter informacyjny i nie stanowi porady prawnej. Stan na
            dzień publikacji.
          </p>
          <div className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-forest p-7 text-white">
            <div>
              <p className="font-serif text-2xl">Ta zmiana dotyczy Twojej sprawy?</p>
              <p className="mt-1 text-[15px] text-white/80">
                Napisz do nas. Sprawdzimy, jakie dokumenty przygotować.
              </p>
            </div>
            <Link
              href="/#kontakt"
              className="rounded-full bg-gold-soft px-6 py-3.5 font-bold text-forest-deep transition hover:bg-white"
            >
              Skontaktuj się
            </Link>
          </div>
        </div>
      </article>
    </BlogChrome>
  );
}
