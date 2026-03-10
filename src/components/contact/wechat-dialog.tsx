"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import Button from "@/components/ui/button";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { createPortal } from "react-dom";

type WeChatDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

function WeChatDialogContent({ open, onOpenChange }: WeChatDialogProps) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onOpenChange(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onOpenChange]);
  useEffect(() => {
    if (!open) return;

    const preventScroll = (e: Event) => {
      e.preventDefault();
    };

    window.addEventListener("wheel", preventScroll, { passive: false });
    window.addEventListener("touchmove", preventScroll, { passive: false });

    return () => {
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
    };
  }, [open]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center px-4 transition-all duration-300",
        open
          ? "pointer-events-auto bg-black/60 opacity-100"
          : "pointer-events-none bg-black/0 opacity-0",
      )}
      onClick={() => onOpenChange(false)}
      aria-hidden={!open}
    >
      <div
        className={cn(
          "w-full max-w-md rounded-3xl border border-white/10 bg-zinc-950/90 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl",
          "transform transition-all duration-300 ease-out",
          open
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-2 scale-95 opacity-0",
        )}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="wechat-dialog-title"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-zinc-500">
              WeChat
            </p>
            <h3
              id="wechat-dialog-title"
              className="mt-2 text-xl font-semibold tracking-tight text-zinc-100"
            >
              Contact me on WeChat
            </h3>
          </div>

          <Button type="button" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </div>

        <div className="mt-6 space-y-4">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
            <p className="text-sm text-zinc-400">WeChat ID</p>
            <p className="mt-2 text-base font-medium text-zinc-100">Xee</p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
            <p className="text-sm text-zinc-400">QR Code</p>

            <div className="mt-4 flex justify-center">
              <Image
                src="/wechat-qr.png"
                alt="WeChat QR code"
                width={192}
                height={192}
                className="rounded-2xl border border-zinc-800 bg-white object-cover p-4"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WeChatDialog() {
  const [open, setOpen] = useState(false);
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPortalRoot(document.body); 
  }, []);
  return (
    <>
      <Button
        type="button"
        className="bg-transparent text-zinc-300 hover:bg-zinc-900/80"
        onClick={() => setOpen(true)}
      >
        <span className="flex items-center gap-2">
          <MessageCircle size={16} />
          WeChat
        </span>
      </Button>

      {portalRoot ?
      createPortal(
        <WeChatDialogContent open={open} onOpenChange={setOpen} />,
        document.body,
      ): null}
    </>
  );
}