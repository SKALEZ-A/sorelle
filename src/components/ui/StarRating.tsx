import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRating({
  rating,
  reviewCount,
  size = "md",
  className,
}: {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md";
  className?: string;
}) {
  const filled = Math.round(rating);
  const sm = size === "sm";
  return (
    <div
      className={cn(
        "flex items-center text-cocoa-600",
        sm ? "gap-1.5 text-[0.65rem] sm:text-xs" : "gap-3 text-sm",
        className,
      )}
    >
      <span className={cn("flex", sm ? "gap-0.5" : "gap-1")} aria-label={`Rated ${rating} out of 5`}>
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className={cn(
              sm ? "size-3" : "size-4",
              i < filled ? "fill-rose-brand text-rose-brand" : "text-blush-400",
            )}
            strokeWidth={1.5}
          />
        ))}
      </span>
      <span>({rating.toFixed(1)})</span>
      {reviewCount !== undefined && <span>{reviewCount} reviews</span>}
    </div>
  );
}
