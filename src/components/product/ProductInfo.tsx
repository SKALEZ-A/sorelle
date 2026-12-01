"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Ruler, ShoppingCart, X } from "lucide-react";
import { PriceTag } from "@/components/product/PriceTag";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { StarRating } from "@/components/ui/StarRating";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

const sizeChart = [
  ["XS", "31–32", "24–25", "34–35"],
  ["S", "33–34", "26–27", "36–37"],
  ["M", "35–36", "28–29", "38–39"],
  ["L", "37–39", "30–32", "40–42"],
  ["XL", "40–42", "33–35", "43–45"],
];

export function ProductInfo({ product, categoryName }: { product: Product; categoryName?: string }) {
  const router = useRouter();
  const { addItem } = useCart();
  const [color, setColor] = useState(product.colors[0]?.name ?? "");
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0] : null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const sizeGuide = useRef<HTMLDialogElement>(null);

  const add = () => {
    if (!size) {
      setError("Please select a size");
      return false;
    }
    addItem({ productId: product.id, color, size, quantity });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
    return true;
  };

  return (
    <div>
      {categoryName && (
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-rose-brand">{categoryName}</p>
      )}
      <h1 className="mt-2 font-serif text-3xl text-cocoa-900 sm:text-4xl">{product.name}</h1>
      <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} size="lg" className="mt-4" />
      {product.rating !== undefined && (
        <div className="mt-3">
          <StarRating rating={product.rating} reviewCount={product.reviewCount} />
        </div>
      )}
      <p className="mt-6 text-sm leading-7 text-cocoa-700">{product.description}</p>

      {product.colors.length > 0 && (
        <fieldset className="mt-7">
          <legend className="text-sm font-medium text-cocoa-900">Color</legend>
          <div className="mt-3 flex gap-4">
            {product.colors.map((c) => (
              <button
                key={c.name}
                type="button"
                title={c.name}
                aria-label={c.name}
                aria-pressed={color === c.name}
                onClick={() => setColor(c.name)}
                className={cn(
                  "size-7 rounded-full ring-offset-2 ring-offset-blush-50 transition",
                  color === c.name ? "ring-2 ring-rose-brand" : "hover:ring-2 hover:ring-blush-400",
                )}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </fieldset>
      )}

      <fieldset className="mt-7">
        <div className="flex items-center justify-between">
          <legend className="text-sm font-medium text-cocoa-900">Size</legend>
          <button
            type="button"
            onClick={() => sizeGuide.current?.showModal()}
            className="flex items-center gap-1.5 text-xs text-cocoa-800 underline underline-offset-2 hover:text-rose-brand"
          >
            <Ruler className="size-4" strokeWidth={1.5} />
            Size Guide
          </button>
        </div>
        <div className="mt-3 flex flex-wrap gap-3">
          {product.sizes.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={size === s}
              onClick={() => {
                setSize(s);
                setError(null);
              }}
              className={cn(
                "h-11 min-w-[3.25rem] rounded-lg border px-3 text-sm transition",
                size === s
                  ? "border-cocoa-900 bg-cocoa-900 text-white"
                  : "border-blush-300 bg-white/50 text-cocoa-800 hover:border-rose-brand",
              )}
            >
              {s}
            </button>
          ))}
        </div>
        {error && <p className="mt-2 text-xs text-rose-deep">{error}</p>}
      </fieldset>

      <p className="mt-6 flex items-center gap-2 text-sm text-cocoa-800">
        <span className={cn("size-2 rounded-full", product.inStock ? "bg-green-500" : "bg-cocoa-600")} />
        {product.inStock ? "In Stock" : "Out of Stock"}
      </p>

      <div className="mt-5 flex gap-3">
        <QuantityStepper value={quantity} onChange={setQuantity} />
        <button
          type="button"
          disabled={!product.inStock}
          onClick={add}
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-cocoa-900 text-sm font-medium text-white transition-colors hover:bg-cocoa-950 disabled:opacity-50"
        >
          <ShoppingCart className="size-4" />
          {added ? "Added to Cart" : "Add to Cart"}
        </button>
      </div>
      <button
        type="button"
        disabled={!product.inStock}
        onClick={() => add() && router.push("/cart")}
        className="mt-3 h-12 w-full rounded-full border border-rose-brand/60 bg-white/40 text-sm font-medium text-cocoa-900 transition-colors hover:bg-blush-200 disabled:opacity-50"
      >
        Buy Now
      </button>

      <dialog
        ref={sizeGuide}
        className="m-auto w-[min(32rem,calc(100%-2rem))] rounded-2xl bg-blush-50 p-6 text-cocoa-900 backdrop:bg-cocoa-950/50"
        onClick={(e) => e.target === e.currentTarget && sizeGuide.current?.close()}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl">Size Guide</h2>
          <button type="button" aria-label="Close" onClick={() => sizeGuide.current?.close()}>
            <X className="size-5" />
          </button>
        </div>
        <table className="mt-5 w-full text-left text-sm">
          <thead className="border-b border-blush-300 text-cocoa-600">
            <tr>
              {["Size", "Bust (in)", "Waist (in)", "Hips (in)"].map((h) => (
                <th key={h} className="py-2 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sizeChart.map((row) => (
              <tr key={row[0]} className="border-b border-blush-200 last:border-0">
                {row.map((cell, i) => (
                  <td key={i} className={cn("py-2", i === 0 && "font-medium")}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </dialog>
    </div>
  );
}
