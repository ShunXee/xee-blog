import { cn } from "@/lib/cn";
import { ReactNode } from "react";

type TagProps = {
  children: ReactNode;
  className?: string;
};

export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        "rounded-full border border-zinc-800 bg-zinc-950/80 px-2.5 py-1",
        "text-xs text-zinc-500 transition-all duration-300",
        "hover:border-zinc-700 hover:text-zinc-400",
        className,
      )}
    >
      {children}
    </span>
  );
}
