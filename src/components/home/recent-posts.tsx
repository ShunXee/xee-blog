import Link from "next/link";
import { getAllPostsMeta } from "@/lib/posts";
import { PostCard } from "@/components/posts/post-card";
import { cn } from "@/lib/cn";
import Button from "@/components/ui/button";

export function RecentPosts() {
  const RECENT_POST_LIMIT = 4;
  const recentPosts = getAllPostsMeta().slice(0, RECENT_POST_LIMIT);

  return (
    <section
      className={cn(
        "mt-25 rounded-3xl border border-zinc-800/70",
        "bg-zinc-900/40 backdrop-blur-lg",
        "p-4 sm:p-8",
        "transition-colors hover:border-zinc-700",
      )}
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm tracking-[0.18em] text-zinc-500 uppercase">
            Recent writing
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-100">
            Posts
          </h2>
        </div>
        <Button asChild>
          <Link href="/blog">All posts</Link>
        </Button>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {recentPosts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
