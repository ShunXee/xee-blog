import type { Metadata } from "next";
import Link from "next/link";
import {
  formatDate,
  getAdjacentPosts,
  getAllPostSlugs,
  getPostBySlug,
} from "@/lib/posts";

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
    <main>
      <div className="flex items-center justify-between">
        <Link
          className="text-sm text-zinc-400 hover:text-zinc-200"
          href="/blog"
        >
          ← Back
        </Link>
        <time className="text-xs text-zinc-500">{formatDate(meta.date)}</time>
      </div>

      <header className="mt-10">
        <h1 className="text-3xl font-semibold tracking-tight">{meta.title}</h1>
        {meta.description ? (
          <p className="mt-3 text-zinc-400">{meta.description}</p>
        ) : null}
      </header>

      <article
        className="prose prose-invert prose-headings:tracking-tight prose-a:text-zinc-200 prose-a:underline-offset-4 mt-10 max-w-none"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />

      {prev || next ? (
        <nav className="mt-16 grid gap-4 border-t border-zinc-800/60 pt-8 sm:grid-cols-2">
          <div>
            {prev ? (
              <>
                <p className="text-xs text-zinc-500">上一篇</p>
                <Link
                  href={`/blog/${prev.slug}`}
                  className="mt-2 block text-sm text-zinc-200 hover:underline"
                >
                  {prev.title}
                </Link>
              </>
            ) : null}
          </div>

          <div className="sm:text-right">
            {next ? (
              <>
                <p className="text-xs text-zinc-500">下一篇</p>
                <Link
                  href={`/blog/${next.slug}`}
                  className="mt-2 block text-sm text-zinc-200 hover:underline"
                >
                  {next.title}
                </Link>
              </>
            ) : null}
          </div>
        </nav>
      ) : null}
    </main>
  );
}
