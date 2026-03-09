import Link from "next/link";
import { formatDate, getAllPostsMeta } from "@/lib/posts";
import Button from "@/components/ui/button";

export default function Home() {
  const recentPosts = getAllPostsMeta().slice(0, 4);

  return (
    <main className="pt-2 pb-16">
      <section className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-1 text-sm text-zinc-400">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
            Writing on React, Next.js, TypeScript and web engineering
          </div>

          <h1 className="mt-6 max-w-3xl text-5xl font-semibold tracking-tight text-zinc-50 sm:text-6xl">
            Build, write, and refine
            <span className="block text-zinc-400">
              a minimal developer blog.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
            这里记录我对前端工程、React、Next.js 和开发实践的理解。
            我希望这个网站本身也成为一个长期演进的作品：清晰、克制、可维护。
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild>
              <Link href="/blog">Read blog</Link>
            </Button>

            <Button
              asChild
              className="bg-transparent text-zinc-300 hover:bg-zinc-900/80"
            >
              <a href="https://github.com/" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3 text-sm text-zinc-500">
            {[
              "Next.js",
              "React",
              "TypeScript",
              "Tailwind CSS",
              "Markdown",
              "SSG",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1.5"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <aside className="hidden lg:block">
          <div className="overflow-hidden rounded-3xl border border-zinc-800/80 bg-zinc-900/60 shadow-[0_8px_30px_rgba(0,0,0,0.18)] backdrop-blur">
            <div className="flex items-center gap-2 border-b border-zinc-800/80 px-5 py-4">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />

              <div className="ml-auto rounded-full border border-zinc-800 bg-zinc-950/80 px-3 py-1 text-xs text-zinc-400">
                Preview
              </div>
            </div>

            <div className="space-y-5 p-5">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4">
                <div className="text-xs tracking-[0.18em] text-zinc-500 uppercase">
                  About this site
                </div>
                <p className="mt-3 text-sm leading-7 text-zinc-300">
                  App Router, TypeScript, Markdown-based content, static export,
                  and a deliberately small architecture.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-medium text-zinc-100">
                      Latest post flow
                    </div>
                    <div className="mt-2 text-sm leading-7 text-zinc-400">
                      Write in Markdown → build with SSG → deploy as static
                      files
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 text-xs text-zinc-400">
                    Stable
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4">
                <div className="text-sm font-medium text-zinc-100">
                  Principles
                </div>
                <ul className="mt-3 space-y-3 text-sm text-zinc-400">
                  <li>• keep the structure readable</li>
                  <li>• prefer static generation</li>
                  <li>• avoid unnecessary abstraction</li>
                </ul>
              </div>
            </div>
          </div>
        </aside>
      </section>

      <section className="mt-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm tracking-[0.18em] text-zinc-500 uppercase">
              Recent writing
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100">
              最近文章
            </h2>
          </div>

          <Link
            href="/blog"
            className="text-sm text-zinc-400 transition-colors hover:text-zinc-200"
          >
            查看全部 →
          </Link>
        </div>

        <div className="mt-8 grid gap-4">
          {recentPosts.map((post) => (
            <article
              key={post.slug}
              className="group rounded-3xl border border-zinc-800/70 bg-zinc-900/40 p-5 transition-all duration-200 hover:border-zinc-700 hover:bg-zinc-900/70"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <h3 className="text-lg font-medium tracking-tight text-zinc-100">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="transition-colors group-hover:text-white"
                    >
                      {post.title}
                    </Link>
                  </h3>

                  {post.description ? (
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-400">
                      {post.description}
                    </p>
                  ) : null}

                  {post.tags?.length ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-zinc-800 bg-zinc-950/80 px-2.5 py-1 text-xs text-zinc-500"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>

                <time className="shrink-0 text-xs text-zinc-500">
                  {formatDate(post.date)}
                </time>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
