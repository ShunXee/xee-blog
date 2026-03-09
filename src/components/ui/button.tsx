import { ReactNode } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  className?: string;
  asChild?: boolean;
};

export default function Button({ children, className, asChild }: Props) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={cn(
        "inline-flex items-center justify-center",
        "rounded-full border border-zinc-800 bg-zinc-900/80",
        "px-3 py-1.5",
        "text-sm text-zinc-300",
        "transition-all duration-300",
        "hover:-translate-y-1 hover:border-zinc-700 hover:bg-zinc-800 hover:text-white",
        className,
      )}
    >
      {children}
    </Comp>
  );
}
