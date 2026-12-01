"use client";

import { ChevronDown } from "lucide-react";
import { sortOptions, type SortValue } from "@/lib/shop";
import { cn } from "@/lib/utils";

export function SortSelect({
  value,
  onChange,
  prefix = "",
  className,
}: {
  value: SortValue;
  onChange: (value: SortValue) => void;
  prefix?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <select
        aria-label="Sort products"
        value={value}
        onChange={(e) => onChange(e.target.value as SortValue)}
        className="h-10 w-full cursor-pointer appearance-none truncate rounded-lg border border-blush-300 bg-white/70 pl-3 pr-9 text-xs text-cocoa-800 focus:border-rose-brand focus:outline-none sm:text-sm"
      >
        {sortOptions.map((o) => (
          <option key={o.value} value={o.value}>
            {prefix}
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-cocoa-600" />
    </div>
  );
}
