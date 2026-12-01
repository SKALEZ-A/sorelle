"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  className?: string;
};

export function QuantityStepper({ value, onChange, min = 1, max = 99, size = "md", className }: Props) {
  const btn = cn(
    "flex items-center justify-center text-cocoa-800 transition-colors hover:text-rose-brand disabled:opacity-40",
    size === "sm" ? "w-8" : "w-11",
  );
  return (
    <div
      className={cn(
        "inline-flex items-stretch divide-x divide-blush-300 rounded-lg border border-blush-300 bg-white/60",
        size === "sm" ? "h-9" : "h-12",
        className,
      )}
    >
      <button type="button" className={btn} aria-label="Decrease quantity" disabled={value <= min} onClick={() => onChange(value - 1)}>
        <Minus className="size-3.5" />
      </button>
      <span className={cn("flex items-center justify-center text-sm tabular-nums", size === "sm" ? "w-10" : "w-12")} aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} aria-label="Increase quantity" disabled={value >= max} onClick={() => onChange(value + 1)}>
        <Plus className="size-3.5" />
      </button>
    </div>
  );
}
