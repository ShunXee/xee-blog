import Link from "next/link";
import { formatDate, type PostMeta } from "@/lib/posts";
import { Tag } from "@/components/ui/tag";
import { cn } from "@/lib/cn";

type PostCardProps = {
  post: PostMeta;
  className?: string;
};

export function PostCard({ post, className }: PostCardProps) {
  return (
    <article
      className={cn(
        "group mx-auto w-full rounded-3xl border border-zinc-800/70 bg-zinc-900/40 p-5 transition-all duration-300",
        "hover:-translate-y-1 hover:border-zinc-700 hover:bg-zinc-900/70 hover:shadow-[0_10px_30px_rgba(0,0,0,0.18)]",
        className,
      )}
    >
      <div
        className={cn(
          "flex flex-col gap-5",
          "sm:flex-row sm:items-start sm:justify-between",
        )}
      >
        <div className="min-w-0">
          <h3 className="text-lg font-bold tracking-tight text-zinc-100">
            <Link
              href={`/blog/${post.slug}`}
              className="transition-colors group-hover:text-white"
            >
              {post.title}
            </Link>
          </h3>

          {post.description ? (
            <p className="mt-1 min-h-14 max-w-2xl text-sm leading-7 text-zinc-400">
              {post.description}
            </p>
          ) : null}

          {post.tags?.length ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          ) : null}
        </div>

        <time className="shrink-0 text-sm text-zinc-400">
          {formatDate(post.date)}
        </time>
      </div>
    </article>
  );
}
