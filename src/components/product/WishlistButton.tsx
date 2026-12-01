"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

export function WishlistButton({ className }: { className?: string }) {
  const [active, setActive] = useState(false);
  return (
    <button
      type="button"
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={active}
      onClick={(e) => {
        e.preventDefault();
        setActive((a) => !a);
      }}
      className={cn(
        "flex size-8 items-center justify-center rounded-lg bg-white/60 text-cocoa-800 backdrop-blur transition hover:bg-white",
        className,
      )}
    >
      <Heart className={cn("size-4", active && "fill-rose-brand text-rose-brand")} strokeWidth={1.6} />
    </button>
  );
}
