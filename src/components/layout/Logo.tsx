import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  tone?: "dark" | "light";
  layout?: "inline" | "stacked";
  size?: "sm" | "lg";
};

export function Logo({ className, tone = "dark", layout = "inline", size = "sm" }: Props) {
  const stacked = layout === "stacked";
  return (
    <Link
      href="/"
      aria-label="SORELLE home"
      className={cn("inline-flex items-center", stacked ? "flex-col gap-2" : "gap-2", className)}
    >
      <Image
        src="/brand/emblem.png"
        alt=""
        width={72}
        height={90}
        className={cn("h-auto", size === "lg" ? "w-24 sm:w-28" : "w-9 sm:w-11")}
        priority
      />
      <span className={cn("flex flex-col leading-none", stacked && "items-center")}>
        <span
          className={cn(
            "font-serif tracking-[0.3em]",
            size === "lg" ? "text-3xl" : "text-xl sm:text-2xl",
            tone === "dark" ? "text-rose-brand" : "text-blush-200",
          )}
        >
          SORELLE
        </span>
        <span
          className={cn(
            "mt-1 uppercase tracking-[0.3em]",
            size === "lg" ? "text-xs" : "text-[0.5rem] sm:text-[0.6rem]",
            tone === "dark" ? "text-rose-brand" : "text-blush-300",
          )}
        >
          Style &amp; Beauty
        </span>
      </span>
    </Link>
  );
}
