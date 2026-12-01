"use client";

import { useEffect, useState, useCallback } from "react";
import { useCart } from "@/context/CartContext";
import { getCartLines, getCartTotals, type CartLine } from "@/lib/cart";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TrustStrip } from "@/components/ui/TrustStrip";
import { CreditCard, ShieldCheck, Truck, AlertTriangle } from "lucide-react";
import type { CheckoutFormData } from "@/types";

const trustItems = [
  { Icon: ShieldCheck, title: "Secure Checkout", subtitle: "100% safe & encrypted" },
  { Icon: CreditCard, title: "Multiple Payment Options", subtitle: "Cards, Bank Transfer, USSD" },
  { Icon: Truck, title: "Fast & Reliable Delivery", subtitle: "Across Nigeria & Beyond" },
];

export function CheckoutClient() {
  const { items, hydrated } = useCart();
  const [lines, setLines] = useState<CartLine[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<"form" | "processing">("form");

  const [formData, setFormData] = useState<CheckoutFormData>({
    customer_name: "",
    customer_email: "",
    customer_phone: "",
    delivery_address: "",
  });

  useEffect(() => {
    if (hydrated) {
      setLoading(true);
      getCartLines(items).then((data) => {
        setLines(data);
        setLoading(false);
      });
    }
  }, [items, hydrated]);

  const totals = getCartTotals(lines);
  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!lines.length) {
        setError("Your cart is empty.");
        return;
      }
      if (!formData.customer_name || !formData.customer_email || !formData.customer_phone || !formData.delivery_address) {
        setError("Please fill in all required fields.");
        return;
      }

      setSubmitting(true);
      setStep("processing");

      const checkoutPayload = {
        customer_name: formData.customer_name,
        customer_email: formData.customer_email,
        customer_phone: formData.customer_phone,
        delivery_address: formData.delivery_address,
        items: lines.map((l) => ({
          product_id: l.product.id,
          product_name: l.product.name,
          unit_price: l.product.price,
          quantity: l.quantity,
        })),
        subtotal: totals.saleTotal,
        delivery_fee: 0,
        total: totals.total,
      };

      try {
        const res = await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(checkoutPayload),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Checkout failed");
        }

        if (data.authorization_url) {
          window.location.href = data.authorization_url;
        } else {
          setError("No payment URL received from server.");
          setSubmitting(false);
          setStep("form");
        }
      } catch (err: any) {
        setError(err.message || "An unexpected error occurred.");
        setSubmitting(false);
        setStep("form");
      }
    },
    [lines, formData, totals],
  );

  const handleChange = (key: keyof CheckoutFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setError(null);
  };

  if (!hydrated) return null;

  if (loading || !lines.length) {
    return (
      <Container className="py-10 sm:py-14">
        <Eyebrow>Checkout</Eyebrow>
        <h1 className="mt-3 font-serif text-3xl text-cocoa-900 sm:text-4xl">Checkout</h1>
        <p className="mt-3 text-sm text-cocoa-700">
          {loading ? "Loading your cart…" : "Your cart is empty."}
        </p>
        {!loading && lines.length === 0 && (
          <ButtonLink href="/shop" className="mt-6">
            Start Shopping
          </ButtonLink>
        )}
      </Container>
    );
  }

  return (
    <Container className="py-10 sm:py-14">
      <Eyebrow>Checkout</Eyebrow>
      <h1 className="mt-3 font-serif text-3xl text-cocoa-900 sm:text-4xl">Checkout</h1>
      <p className="mt-3 text-sm text-cocoa-700">
        Please enter your delivery details to complete your order.
      </p>

      {error && <p className="mt-4 rounded-lg bg-rose-deep/10 border border-rose-deep/20 px-4 py-3 text-sm text-rose-deep">{error}</p>}

      <form onSubmit={handleSubmit} className="mt-8 grid gap-6 sm:grid-cols-4 lg:gap-8">
        <div className="col-span-full sm:col-span-2">
          <label htmlFor="customer_name" className="block text-sm font-medium text-cocoa-700">
            Full Name
          </label>
          <input
            id="customer_name"
            value={formData.customer_name}
            onChange={(e) => handleChange("customer_name", e.target.value)}
            placeholder="e.g. Adaeze Nwosu"
            className="mt-1 block w-full rounded-lg border border-blush-300 bg-white/70 px-4 py-3 text-sm outline-none focus:border-rose-brand"
          />
        </div>
        <div className="col-span-full sm:col-span-2">
          <label htmlFor="customer_email" className="block text-sm font-medium text-cocoa-700">
            Email Address
          </label>
          <input
            id="customer_email"
            type="email"
            value={formData.customer_email}
            onChange={(e) => handleChange("customer_email", e.target.value)}
            placeholder="adaeze@example.com"
            className="mt-1 block w-full rounded-lg border border-blush-300 bg-white/70 px-4 py-3 text-sm outline-none focus:border-rose-brand"
          />
        </div>
        <div className="col-span-full sm:col-span-2">
          <label htmlFor="customer_phone" className="block text-sm font-medium text-cocoa-700">
            Phone Number
          </label>
          <input
            id="customer_phone"
            value={formData.customer_phone}
            onChange={(e) => handleChange("customer_phone", e.target.value)}
            placeholder="e.g. 08012345678"
            className="mt-1 block w-full rounded-lg border border-blush-300 bg-white/70 px-4 py-3 text-sm outline-none focus:border-rose-brand"
          />
        </div>
        <div className="col-span-full">
          <label htmlFor="delivery_address" className="block text-sm font-medium text-cocoa-700">
            Delivery Address
          </label>
          <textarea
            id="delivery_address"
            value={formData.delivery_address}
            onChange={(e) => handleChange("delivery_address", e.target.value)}
            placeholder="e.g. 12 Peace Street, Ikeja, Lagos"
            rows={3}
            className="mt-1 block w-full rounded-lg border border-blush-300 bg-white/70 px-4 py-3 text-sm outline-none focus:border-rose-brand"
          />
        </div>
        <div className="col-span-full lg:col-span-4 flex flex-col items-end gap-2">
          <button
            type="submit"
            disabled={submitting}
            className="flex h-12 items-center justify-center gap-2 rounded-lg bg-cocoa-900 px-6 text-sm font-medium text-white transition-colors hover:bg-cocoa-950 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? "Processing…" : "Proceed to Payment"}
          </button>
        </div>
      </form>

      <TrustStrip items={trustItems} layout="stacked" className="mt-10" />
    </Container>
  );
}