"use client";

import { useState } from "react";
import { RefreshCw, ShieldCheck, Truck } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/ui/Container";

const perks = [
  { Icon: Truck, title: "Free Shipping", text: "On Orders Over $100" },
  { Icon: ShieldCheck, title: "Secure Payments", text: "Shop with Confidence" },
  { Icon: RefreshCw, title: "Easy Returns", text: "Hassle Free" },
];

export function NewsletterStrip() {
  const [subscribed, setSubscribed] = useState(false);
  return (
    <section className="border-t border-blush-300/60 bg-gradient-to-r from-blush-200 via-blush-100 to-blush-200">
      <Container className="grid items-center gap-8 py-8 lg:grid-cols-[auto_1fr_auto] lg:gap-10">
        <div className="flex justify-center lg:justify-start">
          <Logo />
        </div>
        <ul className="grid grid-cols-3 gap-3 lg:border-x lg:border-blush-400 lg:px-8">
          {perks.map(({ Icon, title, text }) => (
            <li key={title} className="flex flex-col items-center text-center">
              <Icon className="size-6 text-cocoa-800" strokeWidth={1.4} />
              <p className="mt-2 text-xs text-cocoa-900 sm:text-sm">{title}</p>
              <p className="mt-0.5 text-[0.65rem] text-cocoa-600 sm:text-xs">{text}</p>
            </li>
          ))}
        </ul>
        <form
          className="mx-auto w-full max-w-sm lg:mx-0"
          onSubmit={(e) => {
            e.preventDefault();
            setSubscribed(true);
          }}
        >
          <h3 className="text-sm font-medium text-cocoa-900">Join Our Newsletter</h3>
          <p className="mt-1 text-xs leading-relaxed text-cocoa-600">
            Be the first to know about new arrivals, exclusive offers and more.
          </p>
          {subscribed ? (
            <p role="status" className="mt-3 text-sm text-rose-deep">
              Thanks for subscribing! ♡
            </p>
          ) : (
            <div className="mt-3 flex gap-2">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="Enter your email address"
                className="h-10 min-w-0 flex-1 rounded-lg border border-blush-300 bg-white/80 px-3 text-xs text-cocoa-900 placeholder:text-cocoa-600/70 focus:border-rose-brand focus:outline-none"
              />
              <button
                type="submit"
                className="h-10 shrink-0 rounded-lg bg-rose-brand px-4 text-xs font-medium text-white transition-colors hover:bg-rose-deep"
              >
                Subscribe
              </button>
            </div>
          )}
        </form>
      </Container>
    </section>
  );
}
