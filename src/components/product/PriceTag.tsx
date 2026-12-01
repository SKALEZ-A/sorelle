import { cn, discountPercent, formatPrice } from "@/lib/utils";

type Props = {
  price: number;
  compareAtPrice?: number;
  size?: "sm" | "lg";
  className?: string;
};

export function PriceTag({ price, compareAtPrice, size = "sm", className }: Props) {
  const off = discountPercent(price, compareAtPrice);
  const lg = size === "lg";
  return (
    <div className={cn("flex flex-wrap items-center", lg ? "gap-4" : "gap-3", className)}>
      <span className={cn("font-semibold text-cocoa-950", lg ? "text-3xl" : "text-base")}>
        {formatPrice(price)}
      </span>
      {off > 0 && (
        <>
          <s className={cn("text-cocoa-600/70", lg ? "text-base" : "text-[0.7rem]")}>
            {formatPrice(compareAtPrice!)}
          </s>
          <span
            className={cn(
              "rounded-full font-medium",
              lg
                ? "bg-rose-brand px-3 py-1 text-xs text-white"
                : "bg-blush-300 px-2 py-0.5 text-[0.6rem] text-rose-brand",
            )}
          >
            {off}% OFF
          </span>
        </>
      )}
    </div>
  );
}
