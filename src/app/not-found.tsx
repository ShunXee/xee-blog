import Link from "next/link";
import Button from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[70vh] items-center rounded-3xl border border-white/10 bg-white/5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur">
      <div className="mx-auto max-w-2xl px-6">
        <p className="text-8xl font-extrabold text-white/15">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          Page Not Found
        </h1>
        <p className="mt-4 text-zinc-400">
          The page you’re looking for may have been moved.
        </p>

        <div className="mt-8">
          <Button asChild>
            <Link href="/">Back Home</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
