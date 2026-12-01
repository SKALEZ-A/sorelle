"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { WishlistButton } from "@/components/product/WishlistButton";
import { StarRating } from "@/components/ui/StarRating";
import { useCart } from "@/context/CartContext";
import { getDefaultSize, getProductHref } from "@/lib/client/products";
import { cn, formatPrice } from "@/lib/utils";
import type { Product, ProductBadge } from "@/types";

export type ProductCardVariant = "full" | "compact";
export type ProductCardLayout = "grid" | "list";

const badges: Record<ProductBadge | "sold-out", { label: string; className: string }> = {
  new: { label: "New", className: "bg-rose-brand text-white" },
  "best-seller": { label: "Best Seller", className: "bg-cocoa-900 text-white" },
  "sold-out": { label: "Sold Out", className: "bg-neutral-500/85 text-white" },
};

export function ProductCard({
  product,
  variant = "full",
  layout = "grid",
}: {
  product: Product;
  variant?: ProductCardVariant;
  layout?: ProductCardLayout;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const href = getProductHref(product);
  const full = variant === "full";
  const list = layout === "list";
  const badge = !product.inStock ? badges["sold-out"] : product.badge ? badges[product.badge] : null;

  return (
    <article
      className={cn(
        "flex rounded-xl border border-blush-300/80 bg-white/50 p-1.5 transition-shadow hover:shadow-md hover:shadow-blush-300/40",
        list ? "flex-row gap-3 sm:gap-5" : "flex-col",
      )}
    >
      <Link
        href={href}
        className={cn(
          "relative block shrink-0 overflow-hidden rounded-lg bg-blush-300",
          list ? "aspect-square w-32 sm:w-48" : full ? "aspect-square" : "aspect-[15/14]",
        )}
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes={list ? "200px" : "(min-width: 1280px) 20vw, (min-width: 768px) 30vw, 50vw"}
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
        {full && badge && (
          <span
            className={cn(
              "absolute left-2 top-2 rounded-full px-2.5 py-0.5 text-[0.65rem] font-medium",
              badge.className,
            )}
          >
            {badge.label}
          </span>
        )}
        <WishlistButton className="absolute right-2 top-2 bg-transparent backdrop-blur-none hover:bg-white/60" />
      </Link>
      <div className={cn("flex min-w-0 flex-1 flex-col px-2 pb-1.5", list ? "py-2" : "pt-3")}>
        <Link href={href} className="text-xs text-cocoa-800 hover:text-rose-brand sm:text-sm">
          {product.name}
        </Link>
        <p className="mt-1.5 text-xs font-medium text-cocoa-900 sm:text-sm">{formatPrice(product.price)}</p>
        {full && product.rating !== undefined && (
          <StarRating size="sm" rating={product.rating} className="mt-1.5" />
        )}
        {list && (
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-cocoa-600">{product.description}</p>
        )}
        {full && (
          <ul className="mt-3 flex gap-1.5" aria-label="Available colours">
            {product.colors.map((c) => (
              <li
                key={c.name}
                title={c.name}
                className="size-3.5 rounded-full ring-1 ring-cocoa-900/15"
                style={{ backgroundColor: c.hex }}
              >
                <span className="sr-only">{c.name}</span>
              </li>
            ))}
          </ul>
        )}
        <div className={cn("mt-auto pt-3", list && "max-w-xs")}>
          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => {
              addItem({
                productId: product.id,
                color: product.colors[0]?.name ?? "",
                size: getDefaultSize(product),
                quantity: 1,
              });
              setAdded(true);
              setTimeout(() => setAdded(false), 1500);
            }}
            className="flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-cocoa-900 text-[0.7rem] font-medium text-white transition-colors hover:bg-cocoa-950 disabled:cursor-not-allowed disabled:bg-neutral-300 sm:text-xs"
          >
            <ShoppingCart className="size-3.5" />
            {!product.inStock ? "Out of Stock" : added ? "Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
