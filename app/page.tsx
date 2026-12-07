import { SiteShell } from "@/components/site-shell";
import { getPostMetas } from "@/lib/blog";

export default function Home() {
  return <SiteShell posts={getPostMetas()} />;
}
