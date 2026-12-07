import Link from "next/link";
import { ArrowIcon } from "@/components/ui/arrow-icon";
import { formatPostDate, type BlogPostMeta } from "@/lib/blog-format";

export function PostCard({ post, readLabel }: { post: BlogPostMeta; readLabel: string }) {
  return (
    <Link
      href={`/blog/${post.slug}/`}
      className="group flex flex-col gap-4 rounded-2xl border border-border bg-surface p-7 transition hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_18px_52px_-36px_rgba(12,52,39,0.5)]"
    >
      <span className="flex items-center justify-between gap-3 text-[13px]">
        <span className="rounded-full bg-forest-soft px-3 py-1 font-bold text-forest">
          {post.category}
        </span>
        <span className="text-muted">{formatPostDate(post.date)}</span>
      </span>
      <span className="font-serif text-[1.4rem] leading-snug">{post.title}</span>
      <span className="text-[15px] leading-7 text-muted">{post.excerpt}</span>
      <span className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-forest group-hover:text-gold-ink">
        {readLabel} <ArrowIcon />
      </span>
    </Link>
  );
}
