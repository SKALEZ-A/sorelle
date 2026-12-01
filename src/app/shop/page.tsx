import type { Metadata } from "next";
import { NewsletterStrip } from "@/components/shop/NewsletterStrip";
import { ShopHero } from "@/components/shop/ShopHero";
import { ShopView } from "@/components/shop/ShopView";

export const metadata: Metadata = { title: "Shop" };

export default function ShopPage() {
  return (
    <>
      <ShopHero />
      <ShopView />
      <NewsletterStrip />
    </>
  );
}
