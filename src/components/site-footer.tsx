import { cn } from "@/lib/cn";

export function SiteFooter() {
  return (
    <footer className="mt-24 rounded-t-3xl border-t border-white/10">
      <div className={cn(
        "mx-auto flex items-center justify-center max-w-7xl gap-4 px-6 py-10 text-sm text-zinc-400",
        "sm:flex-row sm:items-center sm:justify-between"
      )}>
        <div>© {new Date().getFullYear()} xee.blog. All rights reserved.</div>
      </div>
    </footer>
  );
}
