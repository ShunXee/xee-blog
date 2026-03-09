import Link from "next/link";
import type { Metadata } from "next";
import { getAllPostsMeta } from "@/lib/posts";

export const dynamic = "error";

export default function BlogIndexPage() {
  const posts = getAllPostsMeta();

  return (
    <main>
      <div className="flex items-end justify-between">
        <h1 className="text-3xl font-semibold tracking-tight">Blog</h1>
        <Link className="text-sm text-zinc-400 hover:text-zinc-200" href="/">
          Home
        </Link>
      </div>

      <div className="mt-10 space-y-6">
        {posts.map((p) => (
          <article
            key={p.slug}
            className="rounded-2xl border border-zinc-800/60 bg-zinc-950/40 p-5 shadow-sm"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-medium tracking-tight">
                <Link className="hover:underline" href={`/blog/${p.slug}`}>
                  {p.title}
                </Link>
              </h2>
              <time className="shrink-0 text-xs text-zinc-500">{p.date}</time>
            </div>

            {p.description ? (
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {p.description}
              </p>
            ) : null}

            {p.tags?.length ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-zinc-800 px-2 py-0.5 text-xs text-zinc-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </main>
  );
}
