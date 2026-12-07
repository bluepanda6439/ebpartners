import Link from "next/link";
import { PostCard } from "@/components/blog/post-card";
import { Container } from "@/components/layout/container";
import { contactEmail } from "@/lib/contact-data";
import type { BlogPostMeta } from "@/lib/blog-format";
import type { HomeCopy } from "@/lib/home-copy";

export function BlogTeaserSection({
  copy,
  posts,
}: {
  copy: HomeCopy["blog"];
  posts: BlogPostMeta[];
}) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section id="blog" className="border-y border-border bg-surface py-20 md:py-28">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-gold-ink">
              {copy.eyebrow}
            </p>
            <h2 className="font-serif text-4xl font-medium leading-tight md:text-5xl">
              {copy.title}
            </h2>
          </div>
          <Link
            href="/blog/"
            className="rounded-full border-[1.5px] border-forest px-5 py-3 font-bold text-forest transition hover:bg-forest hover:text-white"
          >
            {copy.all} →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <PostCard key={post.slug} post={post} readLabel={copy.read} />
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-forest-soft px-7 py-6">
          <div>
            <p className="text-lg font-bold text-forest">{copy.newsletterTitle}</p>
            <p className="text-sm text-[#3f4a45]">{copy.newsletterBody}</p>
          </div>
          <a
            href={`mailto:${contactEmail}?subject=${encodeURIComponent(copy.newsletterSubject)}`}
            className="rounded-full bg-forest px-6 py-3.5 font-bold text-white transition hover:bg-forest-deep"
          >
            {copy.newsletterCta}
          </a>
        </div>
      </Container>
    </section>
  );
}
