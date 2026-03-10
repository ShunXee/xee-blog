import Link from "next/link";
import { cn } from "@/lib/cn";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t rounded-t-3xl border-white/10 bg-zinc-950/40 backdrop-blur">
      <div
        className={cn(
          "mx-auto max-w-7xl px-6 py-10",
          "flex flex-col gap-4 text-sm text-zinc-400",
          "sm:flex-row sm:items-center sm:justify-between",
        )}
      >
        {/* left */}
        <div className="flex flex-col gap-1">
          <p>© {new Date().getFullYear()} xee.blog</p>
          <p className="text-zinc-500">
            Built with Next.js · Tailwind · Markdown
          </p>
        </div>

        {/* right */}
        <div className="flex items-center gap-4">
          <Link
            href="/rss.xml"
            className="transition-colors hover:text-zinc-200"
          >
            RSS
          </Link>

          <a
            href="https://github.com/ShunXee"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-zinc-200"
          >
            GitHub
          </a>

          <a
            href="mailto:shunxee@foxmail.com"
            className="transition-colors hover:text-zinc-200"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}