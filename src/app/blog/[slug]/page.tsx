import type { Metadata } from "next";
import Link from "next/link";
import {
  formatDate,
  getAdjacentPosts,
  getAllPostSlugs,
  getPostBySlug,
} from "@/lib/posts";
import { Tag } from "@/components/ui/tag";
import Button from "@/components/ui/button";

export const dynamic = "error";

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { meta } = await getPostBySlug(slug);

  return {
    title: meta.title,
    description: meta.description,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { meta, contentHtml } = await getPostBySlug(slug);
  const { prev, next } = getAdjacentPosts(slug);

  return (
    <main className="pb-16 pt-6">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm uppercase tracking-[0.18em] text-zinc-500">
            Article
          </p>
          <time className="shrink-0 text-sm text-zinc-500">
            {formatDate(meta.date)}
          </time>
        </div>

        <header className="mt-8">
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-100 sm:text-5xl">
            {meta.title}
          </h1>

          {meta.description ? (
            <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-400">
              {meta.description}
            </p>
          ) : null}

          {meta.tags?.length ? (
            <div className="mt-6 flex flex-wrap gap-2">
              {meta.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          ) : null}
        </header>

        <section
          className="mt-12"
        >
          <article
            className="prose prose-zinc prose-invert prose-lg max-w-none text-[1.05rem] leading-8 prose-headings:mt-10 prose-headings:mb-4 prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-zinc-100 prose-h2:text-3xl prose-h3:text-2xl prose-p:my-6 prose-p:text-zinc-300 prose-a:text-zinc-100 prose-a:decoration-zinc-500 prose-a:underline-offset-4 hover:prose-a:decoration-zinc-200 prose-strong:font-semibold prose-strong:text-zinc-100 prose-code:rounded-md prose-code:bg-zinc-800/70 prose-code:px-1.5 prose-code:py-0.5 prose-code:text-[0.92em] prose-code:text-zinc-100 prose-li:my-2 prose-li:text-zinc-300 prose-blockquote:border-zinc-700 prose-blockquote:text-zinc-400"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />
          <div className="mt-10 flex items-center justify-end border-t border-zinc-800/70 pt-6">
            <Button
              asChild
              className="bg-zinc-950 px-4 py-2 text-sm font-medium text-zinc-100"
            >
              <Link href="/blog">Back to blog</Link>
            </Button>
          </div>
        </section>

        {prev || next ? (
          <nav className="mt-16 grid gap-4 border-t border-zinc-800/60 pt-8 sm:grid-cols-2">
            <div>
              {prev ? (
                <Link
                  href={`/blog/${prev.slug}`}
                  className="group block rounded-2xl border border-zinc-800/70 bg-zinc-900/40 p-4 transition-all duration-200 hover:border-zinc-700 hover:bg-zinc-900/70"
                >
                  <p className="text-xs text-zinc-500">上一篇</p>
                  <p className="mt-2 text-sm text-zinc-200 transition-colors group-hover:text-white">
                    {prev.title}
                  </p>
                </Link>
              ) : null}
            </div>

            <div>
              {next ? (
                <Link
                  href={`/blog/${next.slug}`}
                  className="group block rounded-2xl border border-zinc-800/70 bg-zinc-900/40 p-4 transition-all duration-200 hover:border-zinc-700 hover:bg-zinc-900/70 sm:text-right"
                >
                  <p className="text-xs text-zinc-500">下一篇</p>
                  <p className="mt-2 text-sm text-zinc-200 transition-colors group-hover:text-white">
                    {next.title}
                  </p>
                </Link>
              ) : null}
            </div>
          </nav>
        ) : null}
      </div>
    </main>
  );
}
