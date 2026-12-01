"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { PriceTag } from "@/components/product/PriceTag";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { useCart } from "@/context/CartContext";
import type { CartLine } from "@/lib/cart";
import { getProductHref } from "@/lib/product-helpers";

export function CartItemRow({ line }: { line: CartLine }) {
  const { updateQuantity, removeItem } = useCart();
  const { product } = line;
  const href = getProductHref(product);

  return (
    <li className="grid grid-cols-[6rem_1fr] gap-5 py-5 first:pt-0 last:pb-0 sm:grid-cols-[7.5rem_1fr] sm:gap-6">
      <Link href={href} className="relative aspect-[4/5] overflow-hidden rounded-lg bg-blush-300">
        <Image src={product.images[0]} alt={product.name} fill sizes="120px" className="object-cover" />
      </Link>
      <div className="relative min-w-0 pr-8">
        <Link href={href} className="text-sm font-medium text-cocoa-900 hover:text-rose-brand">
          {product.name}
        </Link>
        <p className="mt-2 text-xs text-cocoa-600 sm:text-sm">{line.color}</p>
        <p className="mt-0.5 text-xs text-cocoa-600 sm:text-sm">Size: {line.size}</p>
        <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} className="mt-3" />
        <QuantityStepper
          size="sm"
          className="mt-3"
          value={line.quantity}
          onChange={(q) => updateQuantity(line.key, q)}
        />
        <button
          type="button"
          aria-label={`Remove ${product.name}`}
          onClick={() => removeItem(line.key)}
          className="absolute right-0 top-0 p-1 text-cocoa-600 transition-colors hover:text-rose-deep"
        >
          <Trash2 className="size-4" strokeWidth={1.6} />
        </button>
      </div>
    </li>
  );
}
