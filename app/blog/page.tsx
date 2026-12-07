import type { Metadata } from "next";

import { BlogChrome } from "@/components/blog/blog-chrome";
import { BlogIndex } from "@/components/blog/blog-index";
import { getPostMetas } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | EB Partners",
  description:
    "News about changes at the offices and procedures for foreign nationals and employers in Poland.",
};

export default function BlogPage() {
  const posts = getPostMetas();

  return (
    <BlogChrome latestPost={posts[0]}>
      <BlogIndex posts={posts} />
    </BlogChrome>
  );
}
