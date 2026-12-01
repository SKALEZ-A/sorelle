import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type TrustItem = { Icon: LucideIcon; title: string; subtitle: string };

export function TrustStrip({
  items,
  layout = "row",
  className,
}: {
  items: TrustItem[];
  layout?: "row" | "stacked";
  className?: string;
}) {
  const stacked = layout === "stacked";
  return (
    <ul
      className={cn(
        "grid divide-blush-400/70 rounded-xl bg-blush-200/80 py-5",
        stacked ? "grid-cols-3 divide-x" : "gap-y-4 sm:grid-cols-3 sm:divide-x",
        className,
      )}
    >
      {items.map(({ Icon, title, subtitle }) => (
        <li
          key={title}
          className={cn(
            "flex px-3",
            stacked ? "flex-col items-center gap-2 text-center" : "items-center gap-4 sm:justify-center",
          )}
        >
          <Icon
            className={cn("shrink-0", stacked ? "size-6 text-rose-brand" : "size-7 text-cocoa-800")}
            strokeWidth={1.4}
          />
          <div>
            <p className={cn("font-medium text-cocoa-900", stacked ? "text-[0.7rem] sm:text-xs" : "text-xs")}>
              {title}
            </p>
            <p className={cn("mt-0.5 text-cocoa-600", stacked ? "text-[0.6rem] sm:text-[0.7rem]" : "text-[0.7rem]")}>
              {subtitle}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
