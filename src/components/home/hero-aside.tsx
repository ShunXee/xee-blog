export function HeroAside() {
  return (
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
              App Router, TypeScript, Markdown-based content, static export, and
              a deliberately small architecture.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm font-medium text-zinc-100">
                  Latest post flow
                </div>
                <div className="mt-2 text-sm leading-7 text-zinc-400">
                  Write in Markdown → build with SSG → deploy as static files
                </div>
              </div>
              <span className="shrink-0 rounded-full border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 text-xs text-zinc-400">
                Stable
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4">
            <div className="text-sm font-medium text-zinc-100">Principles</div>
            <ul className="mt-3 space-y-3 text-sm text-zinc-400">
              <li>• keep the structure readable</li>
              <li>• prefer static generation</li>
              <li>• avoid unnecessary abstraction</li>
            </ul>
          </div>
        </div>
      </div>
    </aside>
  );
}
