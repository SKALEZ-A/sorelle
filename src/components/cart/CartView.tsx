"use client";

import { useEffect, useState } from "react";
import { CreditCard, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { CartBanner } from "@/components/cart/CartBanner";
import { CartItemRow } from "@/components/cart/CartItemRow";
import { OrderSummary } from "@/components/cart/OrderSummary";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TrustStrip } from "@/components/ui/TrustStrip";
import { useCart } from "@/context/CartContext";
import { getCartLines, getCartTotals, type CartLine } from "@/lib/cart";
import type { PromoCode } from "@/types";

const trustItems = [
  { Icon: ShieldCheck, title: "Secure Checkout", subtitle: "100% safe & encrypted" },
  { Icon: CreditCard, title: "Multiple Payment Options", subtitle: "Cards, Bank Transfer, USSD" },
  { Icon: Truck, title: "Fast & Reliable Delivery", subtitle: "Across Nigeria & Beyond" },
];

export function CartView() {
  const { items, hydrated } = useCart();
  const [promo, setPromo] = useState<PromoCode | null>(null);
  const [lines, setLines] = useState<CartLine[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (hydrated) {
      setLoading(true);
      getCartLines(items).then((data) => {
        setLines(data);
        setLoading(false);
      });
    }
  }, [items, hydrated]);

  const totals = getCartTotals(lines, promo);

  return (
    <section className="py-10 sm:py-14">
      <Container>
        <Eyebrow>Your Cart</Eyebrow>
        <h1 className="mt-3 font-serif text-3xl text-cocoa-900 sm:text-4xl">
          Good <em>Choices</em>, Beautiful <em>You</em> <span className="font-sans font-light">♡</span>
        </h1>
        <p className="mt-3 text-sm text-cocoa-700">
          Review your items and make sure everything is perfect before checkout.
        </p>

        {!hydrated || loading ? (
          <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_24rem]" aria-busy>
            <div className="h-72 animate-pulse rounded-2xl bg-blush-200" />
            <div className="h-96 animate-pulse rounded-2xl bg-blush-200" />
          </div>
        ) : lines.length === 0 ? (
          <div className="mt-8 flex flex-col items-center rounded-2xl border border-blush-300 bg-white/30 px-6 py-16 text-center">
            <ShoppingBag className="size-10 text-rose-brand" strokeWidth={1.3} />
            <h2 className="mt-4 font-serif text-2xl text-cocoa-900">Your cart is empty</h2>
            <p className="mt-2 text-sm text-cocoa-600">Looks like you haven&apos;t added anything yet.</p>
            <ButtonLink href="/shop" className="mt-6">
              Start Shopping
            </ButtonLink>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[minmax(0,1fr)_24rem]">
            <ul className="divide-y divide-blush-300 rounded-2xl border border-blush-300 bg-white/30 p-4 sm:p-6">
              {lines.map((line) => (
                <CartItemRow key={line.key} line={line} />
              ))}
            </ul>
            <div className="lg:sticky lg:top-28">
              <OrderSummary {...totals} promo={promo} onPromoChange={setPromo} />
            </div>
          </div>
        )}

        <TrustStrip items={trustItems} layout="stacked" className="mt-10" />
        <CartBanner className="mt-8" />
      </Container>
    </section>
  );
}
