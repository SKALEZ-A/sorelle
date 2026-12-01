"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Tag, X } from "lucide-react";
import { findPromoCode } from "@/lib/promo";
import { formatPrice } from "@/lib/utils";
import type { PromoCode } from "@/types";

type Props = {
  itemCount: number;
  subtotal: number;
  discount: number;
  total: number;
  promo: PromoCode | null;
  onPromoChange: (promo: PromoCode | null) => void;
};

export function OrderSummary({ itemCount, subtotal, discount, total, promo, onPromoChange }: Props) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  const apply = (e: React.FormEvent) => {
    e.preventDefault();
    const found = findPromoCode(code);
    if (!found) {
      setError("This promo code is not valid.");
      return;
    }
    onPromoChange(found);
    setCode("");
    setError(null);
  };

  return (
    <section className="rounded-2xl border border-blush-300 bg-white/30 p-5 sm:p-6" aria-labelledby="order-summary">
      <h2 id="order-summary" className="font-serif text-xl text-cocoa-900">
        Order Summary
      </h2>
      <dl className="mt-4 space-y-3 text-sm text-cocoa-700">
        <div className="flex justify-between">
          <dt>
            Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})
          </dt>
          <dd className="text-cocoa-900">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>Shipping</dt>
          <dd>Calculated at checkout</dd>
        </div>
        <div className="flex justify-between">
          <dt>Discount</dt>
          <dd className={discount > 0 ? "text-rose-brand" : undefined}>
            {discount > 0 ? `-${formatPrice(discount)}` : formatPrice(0)}
          </dd>
        </div>
      </dl>
      <div className="mt-5 flex items-center justify-between border-y border-blush-300 py-5">
        <span className="font-serif text-xl text-cocoa-900">Total</span>
        <span className="font-serif text-2xl font-semibold text-cocoa-950 sm:text-3xl">{formatPrice(total)}</span>
      </div>

      <div className="mt-5">
        <p className="flex items-center gap-3 text-sm text-cocoa-800">
          <Tag className="size-5" strokeWidth={1.5} />
          Have a promo code?
        </p>
        {promo ? (
          <p className="mt-3 flex items-center justify-between rounded-lg bg-blush-200 px-4 py-2.5 text-sm">
            <span>
              <span className="font-medium">{promo.code}</span> applied — {promo.percentOff}% off
            </span>
            <button type="button" aria-label="Remove promo code" onClick={() => onPromoChange(null)}>
              <X className="size-4" />
            </button>
          </p>
        ) : (
          <form onSubmit={apply} className="mt-3 flex gap-3">
            <input
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setError(null);
              }}
              placeholder="Enter code"
              aria-label="Promo code"
              className="h-11 min-w-0 flex-1 rounded-lg border border-blush-300 bg-white/70 px-4 text-sm outline-none placeholder:text-cocoa-600/70 focus:border-rose-brand"
            />
            <button
              type="submit"
              disabled={!code.trim()}
              className="h-11 rounded-lg bg-rose-brand/85 px-6 text-sm font-medium text-white transition-colors hover:bg-rose-brand disabled:cursor-not-allowed"
            >
              Apply
            </button>
          </form>
        )}
        {error && <p className="mt-2 text-xs text-rose-deep">{error}</p>}
      </div>

      <Link
        href="/checkout"
        className="group mt-6 flex h-12 items-center justify-center gap-2 rounded-lg bg-cocoa-900 text-sm font-medium text-white transition-colors hover:bg-cocoa-950"
      >
        Proceed to Checkout
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
      <Link
        href="/shop"
        className="group mx-auto mt-4 flex w-fit items-center gap-2 text-sm text-cocoa-900 hover:text-rose-brand"
      >
        <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
        Continue Shopping
      </Link>
    </section>
  );
}
