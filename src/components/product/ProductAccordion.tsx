"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type AccordionItem = { title: string; content: React.ReactNode };

export function ProductAccordion({ items, className }: { items: AccordionItem[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={cn("divide-y divide-blush-300 rounded-xl border border-blush-300 bg-white/30 px-4 sm:px-6", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.title}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between py-4 text-left text-sm font-medium text-cocoa-900"
            >
              {item.title}
              <ChevronDown className={cn("size-4 transition-transform", isOpen && "rotate-180")} />
            </button>
            {isOpen && <div className="pb-5 pl-3 text-sm text-cocoa-700">{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
}
