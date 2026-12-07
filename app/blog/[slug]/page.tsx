import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { BlogChrome } from "@/components/blog/blog-chrome";
import { Markdown } from "@/components/blog/markdown";
import { PostView } from "@/components/blog/post-view";
import { getAllPosts, getPost, getPostMetas, pickText } from "@/lib/blog";
import { defaultLocale, type Locale } from "@/lib/i18n";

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
  if (!post) {
    return {};
  }
  const text = pickText(post, defaultLocale);
  return { title: `${text.title} | EB Partners`, description: text.excerpt };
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

  const { bodies, fileName: _fileName, ...meta } = post;
  void _fileName;
  const rendered: Partial<Record<Locale, ReactNode>> = {};
  for (const [code, body] of Object.entries(bodies) as Array<[Locale, string]>) {
    rendered[code] = <Markdown source={body} />;
  }

  return (
    <BlogChrome latestPost={getPostMetas()[0]}>
      <PostView post={meta} bodies={rendered} />
    </BlogChrome>
  );
}
