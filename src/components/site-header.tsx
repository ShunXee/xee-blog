"use client";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/button";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const nav = [
  { href: "/blog", label: "Blog" },
  { href: "/", label: "About" },
  { href: "/rss.xml", label: "RSS" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(() => window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 transition-all duration-300">
      <div
        className={cn(
          "mx-auto max-w-7xl transition-all duration-300",
          scrolled ? "p-2 text-zinc-400" : "py-4",
        )}
      >
        <div
          className={cn(
            "flex items-center justify-between rounded-3xl px-4.5 py-3 transition-all duration-300",
            scrolled
              ? "border border-white/10 bg-white/5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-lg"
              : "border border-transparent bg-transparent",
          )}
        >
          <Link
            href="/"
            className="group flex items-center justify-center gap-3 md:inline-flex"
          >
            <Image
              src="/logo.svg"
              className={cn(
                "rounded-full border border-zinc-800 bg-zinc-900/80",
                "p-0 transition-all duration-300",
                "group-hover:-translate-y-1 group-hover:border-zinc-700 group-hover:bg-zinc-800",
              )}
              alt="xee blog"
              width={40}
              height={40}
            />
            <span
              className={cn(
                "p-0.5 transition-all duration-300",
                "text-3xl leading-none font-bold tracking-tight group-hover:-translate-y-1",
              )}
            >
              xee.blog
            </span>
          </Link>

          <nav className="hidden items-center gap-3 md:flex lg:flex">
            {nav.map((item) => (
              <Button key={item.href} asChild className="text-current">
                <Link href={item.href}>{item.label}</Link>
              </Button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
