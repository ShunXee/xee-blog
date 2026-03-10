import Link from "next/link";
import { getAllPostsMeta } from "@/lib/posts";
import { PostCard } from "@/components/posts/post-card";
import Button from "@/components/ui/button";

export const dynamic = "error";

export default function BlogIndexPage() {
  const posts = getAllPostsMeta();

  return (
    <main className="pb-16 pt-6">
      <section>
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-zinc-500">
              Archive
            </p>

            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-100">
              Blog
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
              A collection of notes on frontend engineering, React, Next.js,
              architecture, and the process of building on the web.
            </p>
          </div>
          <Button asChild>
            <Link href="/">
              Home
            </Link>
          </Button>
          
        </div>

        <div className="mt-6 text-sm text-zinc-500">
          {posts.length} {posts.length === 1 ? "post" : "posts"}
        </div>
      </section>

      <section className="mt-10">
        <div className="grid gap-6">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </main>
  );
}