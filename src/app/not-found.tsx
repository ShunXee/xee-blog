import Link from "next/link";
import Button from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <main className="py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-6xl font-extrabold text-white">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          Page Not Found
        </h1>
        <p className="mt-4 text-zinc-400">
          你访问的页面可能已被移动，或者链接写错了。
        </p>

        <div className="mt-8">
          <Button asChild>
            <Link href="/" className="text-lg">
              Back
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
